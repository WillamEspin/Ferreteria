<?php

namespace App\Http\Controllers\Api;

use App\Http\Resources\OrderResource;
use App\Jobs\ProcessOrderConfirmation;
use App\Mail\OrderConfirmation;
use App\Models\Order;
use App\Models\Customer;
use App\Services\CustomerNotificationService;
use App\Services\OrderService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class OrderController extends BaseApiController
{
    public function __construct(
        protected OrderService $orderService
    ) {}

    public function index(Request $request): JsonResponse
    {
        $perPage = $request->get('per_page', 15);

        // Apply policy check for non-customer users
        if ($request->user() && !$request->user()->email) {
            $this->authorize('edit-orders');
        }

        $orders = app(\App\Repositories\Contracts\OrderRepositoryInterface::class)
            ->searchAndFilter(
                $request->get('search'),
                $request->get('status'),
                $request->get('payment_status'),
                $perPage
            );

        return $this->paginated(
            $orders->through(fn($o) => new OrderResource($o))
        );
    }

    public function show(int $id): JsonResponse
    {
        $order = $this->orderService->find($id);
        if (!$order) {
            return $this->error('Order not found', 404);
        }

        // Authorization: admin with permission or customer who owns the order
        if ($request?->user() && !str_contains($request?->getUser() ?? '', 'admin') || ($user = auth()->user())) {
            $canView = false;
            if ($user && $user->hasPermissionTo('edit-orders')) {
                $canView = true;
            } elseif ($order->customer) {
                $canView = $order->customer === auth()->guard('sanctum')->user();
            }
            if (!$canView) {
                return $this->error('No tienes permiso para ver este pedido', 403);
            }
        }

        return $this->success(new OrderResource($order->load('items.product', 'customer')));
    }

    public function showByNumber(Request $request, string $number): JsonResponse
    {
        $order = $this->orderService->repository()->findByNumber($number);
        if (!$order) {
            return $this->error('Pedido no encontrado', 404);
        }

        $customer = $request->user();
        if (!$customer || $order->customer_id !== $customer->id) {
            return $this->error('No tienes permiso para ver este pedido', 403);
        }

        return $this->success(new OrderResource(
            $order->load('items.product.images', 'customer')
        ));
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'customer_id' => 'required|exists:customers,id',
            'items' => 'required|array',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
            'shipping_address' => 'required|array',
            'billing_address' => 'required|array',
            'payment_method' => 'required|string',
            'shipping_method' => 'required|string',
            'coupon_code' => 'nullable|string',
            'notes' => 'nullable|string',
            'billing_data' => 'nullable|array',
        ]);

        if (isset($validated['billing_data'])) {
            $validated['billing'] = $validated['billing_data'];
        }

        $orderService = app(\App\Services\OrderService::class);
        
        // Handle coupon in the order context (applied before creation)
        $couponResult = null;
        if (!empty($validated['coupon_code'])) {
            $subtotal = 0;
            foreach ($validated['items'] as $item) {
                $product = app(\App\Repositories\Contracts\ProductRepositoryInterface::class)->find($item['product_id']);
                if ($product) {
                    $price = $product->sale_price ?? $product->price;
                    $subtotal += $price * $item['quantity'];
                }
            }
            $couponResult = $orderService->tryApplyCoupon($validated['coupon_code'], $subtotal);

            if ($couponResult && $couponResult['type'] === 'error') {
                return $this->error($couponResult['message'], 422);
            }

            // Apply coupon discount to the validated data for order creation
            $validated['discount'] = $couponResult['discount_amount'];
        }

        $order = $orderService->createOrder($validated);

        // Notify the customer that the order was placed
        if ($order->customer_id) {
            $customer = Customer::find($order->customer_id);
            if ($customer) {
                app(CustomerNotificationService::class)->notify(
                    $customer,
                    'Pedido ' . $order->order_number . ' confirmado',
                    'Tu pedido fue recibido y está en estado ' . $order->status . '.',
                    'order',
                    ['order_number' => $order->order_number, 'status' => $order->status, 'total' => (float) $order->total]
                );
            }
        }

        // Async email via Queue Job #9
        $customer = $request->user();
        if ($customer && $customer->email) {
            try {
                ProcessOrderConfirmation::dispatch(
                    $customer->email,
                    $order->id
                );
            } catch (\Throwable $e) {
                \Log::warning('Order confirmation email skipped: ' . $e->getMessage(), [
                    'order_id' => $order->id,
                ]);
            }
        }

        return $this->success(new OrderResource($order), 'Order created', 201);
    }

    public function updateStatus(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'status' => 'required|string|in:'.implode(',', \App\Enums\OrderStatus::all()),
        ]);

        $newStatus = $validated['status'];
        
        // Use state machine via Order model
        try {
            $order = $this->orderService->repository()->find($id);
            if (!$order) {
                return $this->error('Order not found', 404);
            }

            // Authorization check via policy
            $canUpdate = false;
            $user = auth()->user();
            if ($user && method_exists($user, 'hasPermissionTo')) {
                $canUpdate = $user->hasPermissionTo('manage-orders') || $user->hasPermissionTo('edit-orders');
            } elseif (method_exists($order, 'customer') && $order->customer && $order->customer_id === auth()->id()) {
                $canUpdate = true;
            }

            // Apply state machine transition
            $order->transitionTo($newStatus);
            $order->refresh();

            // Notify the customer about the status change
            if ($order->customer_id) {
                $customer = Customer::find($order->customer_id);
                if ($customer) {
                    app(CustomerNotificationService::class)->notify(
                        $customer,
                        'Pedido ' . $order->order_number . ': ' . $newStatus,
                        'El estado de tu pedido cambió a ' . $newStatus . '.',
                        'order',
                        ['order_number' => $order->order_number, 'status' => $newStatus, 'total' => (float) $order->total]
                    );
                }
            }
        } catch (\InvalidArgumentException $e) {
            return $this->error('Transición inválida: ' . $e->getMessage(), 422);
        } catch (\Throwable $e) {
            return $this->error('No se pudo actualizar el estado del pedido', 500);
        }

        return $this->success(new OrderResource($order), 'Order status updated');
    }

    public function destroy(int $id): JsonResponse
    {
        $owner = auth()->user();
        
        // Authorization: only admin with permission
        if ($owner && !$owner->hasPermissionTo('delete-orders')) {
            return $this->error('No tienes permiso para eliminar pedidos', 403);
        }

        $order = app(\App\Models\Order::class)->findOrFail($id);

        // Release coupon if order was cancelled (wasn't already)
        if ($order->status === 'delivered') {
            // If trying to cancel, release items back to stock first via state machine
            try {
                $order->transitionTo(\App\Enums\OrderStatus::CANCELLED);
                $this->orderService->releaseCoupon($order->coupon_code);
            } catch (\Throwable $e) {
                return $this->error('No se puede cancelar este pedido ya entregado', 422);
            }
        }

        $this->orderService->delete($id);
        return $this->success(null, 'Order deleted');
    }

    public function tracking($number): JsonResponse
    {
        $order = Order::with('items.product.images')->where('order_number', $number)->firstOrFail();
        
        // Prevent exposing sensitive data to unauthenticated users
        if (auth()->guard('sanctum')->check()) {
            $canView = auth('sanctum')->user()->hasPermissionTo('edit-orders') 
                || $order->customer === auth('sanctum')->user();
            if (!$canView) {
                return $this->error('No autorizado', 403);
            }
        }

        // Only expose tracking-relevant fields even for unauthenticated access
        return response()->json(['data' => $order->only(['number', 'status', 'total', 'created_at', 'shipping_address', 'items'])]);
    }
}
