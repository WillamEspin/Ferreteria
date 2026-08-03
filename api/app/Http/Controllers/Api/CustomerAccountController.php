<?php

namespace App\Http\Controllers\Api;

use App\Enums\OrderStatus;
use App\Http\Resources\CustomerResource;
use App\Http\Resources\OrderResource;
use App\Http\Resources\ProductResource;
use App\Models\Cart;
use App\Models\Customer;
use App\Models\CustomerNotification;
use App\Models\Product;
use App\Services\CustomerNotificationService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class CustomerAccountController extends BaseApiController
{
    public function profile(Request $request): JsonResponse
    {
        $customer = $request->user();
        $customer->loadCount('orders');
        return $this->success(new CustomerResource($customer));
    }

    public function updateProfile(Request $request): JsonResponse
    {
        /** @var Customer $customer */
        $customer = $request->user();

        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'phone' => 'nullable|string|max:50',
            'whatsapp' => 'nullable|string|max:50',
            'document_type' => 'nullable|string|max:20',
            'document_number' => 'nullable|string|max:50',
            'address' => 'nullable|string|max:255',
            'city' => 'nullable|string|max:100',
            'state' => 'nullable|string|max:100',
            'zipcode' => 'nullable|string|max:20',
            'country' => 'nullable|string|max:100',
            'password' => 'nullable|string|min:6|confirmed',
        ]);

        if (!empty($validated['password'])) {
            $validated['password'] = Hash::make($validated['password']);
        } else {
            unset($validated['password']);
        }

        $customer->update($validated);

        app(CustomerNotificationService::class)->notify(
            $customer,
            'Información personal actualizada',
            'Los cambios en tu información personal se guardaron correctamente.',
            'profile'
        );

        $customer->refresh()->loadCount('orders');
        return $this->success(new CustomerResource($customer), 'Perfil actualizado');
    }

    public function orders(Request $request): JsonResponse
    {
        /** @var Customer $customer */
        $customer = $request->user();

        $orders = $customer->orders()
            ->with('items.product.images')
            ->latest()
            ->paginate($request->get('per_page', 10));

        return $this->paginated(
            $orders->through(fn($o) => new OrderResource($o))
        );
    }

    public function wishlist(Request $request): JsonResponse
    {
        $products = $request->user()->wishlist()
            ->with('images')
            ->latest()
            ->get();

        return $this->success(ProductResource::collection($products));
    }

    public function addWishlist(Request $request, int $productId): JsonResponse
    {
        $product = Product::find($productId);
        if (!$product) {
            return $this->error('Producto no encontrado', 404);
        }

        $request->user()->wishlist()->syncWithoutDetaching([$productId]);

        return $this->success(['product_id' => $productId], 'Agregado a favoritos');
    }

    public function removeWishlist(Request $request, int $productId): JsonResponse
    {
        $request->user()->wishlist()->detach($productId);

        return $this->success(['product_id' => $productId], 'Eliminado de favoritos');
    }

    public function cart(Request $request): JsonResponse
    {
        $items = $request->user()->cartItems()->with('product.images')->get();

        return $this->success($items->map(function (Cart $item) {
            return [
                'id' => $item->product_id,
                'quantity' => $item->quantity,
                'product' => new ProductResource($item->product),
            ];
        }));
    }

    public function addToCart(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'product_id' => 'required|integer|exists:products,id',
            'quantity' => 'required|integer|min:1',
        ]);

        Cart::updateOrCreate(
            [
                'customer_id' => $request->user()->id,
                'product_id' => $validated['product_id'],
            ],
            ['quantity' => $validated['quantity']]
        );

        return $this->success(null, 'Producto agregado al carrito');
    }

    public function updateCart(Request $request, int $productId): JsonResponse
    {
        $validated = $request->validate([
            'quantity' => 'required|integer|min:1',
        ]);

        Cart::where('customer_id', $request->user()->id)
            ->where('product_id', $productId)
            ->update(['quantity' => $validated['quantity']]);

        return $this->success(null, 'Carrito actualizado');
    }

    public function removeFromCart(Request $request, int $productId): JsonResponse
    {
        Cart::where('customer_id', $request->user()->id)
            ->where('product_id', $productId)
            ->delete();

        return $this->success(null, 'Producto eliminado del carrito');
    }

    public function clearCart(Request $request): JsonResponse
    {
        Cart::where('customer_id', $request->user()->id)->delete();

        return $this->success(null, 'Carrito vaciado');
    }

    public function syncCart(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'items' => 'required|array',
            'items.*.product_id' => 'required|integer|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
        ]);

        $customerId = $request->user()->id;
        $currentIds = Cart::where('customer_id', $customerId)->pluck('product_id')->all();
        $incomingIds = [];

        foreach ($validated['items'] as $item) {
            $incomingIds[] = $item['product_id'];
            Cart::updateOrCreate(
                [
                    'customer_id' => $customerId,
                    'product_id' => $item['product_id'],
                ],
                ['quantity' => $item['quantity']]
            );
        }

        $toRemove = array_diff($currentIds, $incomingIds);
        if (!empty($toRemove)) {
            Cart::where('customer_id', $customerId)->whereIn('product_id', $toRemove)->delete();
        }

        return $this->success(null, 'Carrito sincronizado');
    }

    public function notifications(Request $request): JsonResponse
    {
        $notifications = $request->user()->notifications()
            ->latest()
            ->paginate($request->get('per_page', 20));

        return $this->paginated($notifications);
    }

    public function unreadNotificationsCount(Request $request): JsonResponse
    {
        return $this->success([
            'unread' => $request->user()->notifications()->whereNull('read_at')->count(),
        ]);
    }

    public function markNotificationRead(Request $request, int $id): JsonResponse
    {
        $notification = CustomerNotification::where('customer_id', $request->user()->id)
            ->find($id);

        if (!$notification) {
            return $this->error('Notificación no encontrada', 404);
        }

        $notification->markAsRead();

        return $this->success($notification, 'Notificación marcada como leída');
    }

    public function markAllNotificationsRead(Request $request): JsonResponse
    {
        $request->user()->notifications()->whereNull('read_at')->update([
            'read_at' => now(),
        ]);

        return $this->success(null, 'Todas las notificaciones marcadas como leídas');
    }
}
