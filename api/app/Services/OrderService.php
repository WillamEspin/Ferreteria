<?php

namespace App\Services;

use App\Enums\OrderStatus;
use App\Models\Order;
use App\Models\OrderItem;
use App\Repositories\Contracts\OrderRepositoryInterface;
use App\Repositories\Contracts\ProductRepositoryInterface;
use App\Services\Contracts\BaseServiceInterface;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class OrderService extends BaseService implements BaseServiceInterface
{
    protected ProductRepositoryInterface $productRepository;

    public function __construct(
        OrderRepositoryInterface $repository,
        ProductRepositoryInterface $productRepository
    ) {
        parent::__construct($repository);
        $this->productRepository = $productRepository;
    }

    public function createOrder(array $data): Order
    {
        return DB::transaction(function () use ($data) {
            $orderNumber = 'ORD-' . strtoupper(Str::random(8));

            $subtotal = 0;
            $items = [];

            // Get tax rates from config
            $defaultTaxRate = config('tax.default_rate', 0.16);
            $categoryTaxRates = config('tax.by_category', []);

            foreach ($data['items'] as $item) {
                $product = $this->productRepository->find($item['product_id']);
                if (!$product || $product->stock < $item['quantity']) {
                    throw new \RuntimeException("Insufficient stock for product: {$product?->name}");
                }

                // Check product variants stock too
                if ($product->variants) {
                    foreach ($product->variants as $variant) {
                        if (isset($item['variant_id']) && $variant->id == $item['variant_id']) {
                            if ($variant->stock < $item['quantity']) {
                                throw new \RuntimeException("Insufficient stock for variant: {$variant->name}");
                            }
                            break;
                        }
                    }
                }

                $price = $product->sale_price ?? $product->price;
                $total = $price * $item['quantity'];

                // Determine tax rate for this product's category
                $taxRate = $defaultTaxRate;
                if ($product->category_id && isset($categoryTaxRates[$product->category_id])) {
                    $taxRate = $categoryTaxRates[$product->category_id];
                }

                $taxAmount = $total * $taxRate;

                $items[] = new OrderItem([
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'sku' => $product->sku,
                    'quantity' => $item['quantity'],
                    'price' => $price,
                    'total' => $total,
                    'tax' => $taxAmount,
                ]);

                $subtotal += $total;
            }

            // Recalculate total tax from items
            $totalTax = collect($items)->sum('tax');
            
            $shippingCost = $data['shipping_cost'] ?? 0;
            $discount = $data['discount'] ?? 0;
            $total = $subtotal + $totalTax + $shippingCost - $discount;

            $order = $this->repository->create([
                'order_number' => $orderNumber,
                'customer_id' => $data['customer_id'],
                'status' => OrderStatus::PENDING,
                'subtotal' => $subtotal,
                'tax' => $totalTax,
                'discount' => $discount,
                'shipping_cost' => $shippingCost,
                'total' => $total,
                'payment_method' => $data['payment_method'],
                'payment_status' => 'pending',
                'shipping_method' => $data['shipping_method'],
                'shipping_address' => $data['shipping_address'],
                'billing_address' => $data['billing_address'],
                'coupon_code' => $data['coupon_code'] ?? null,
                'notes' => $data['notes'] ?? null,
            ]);

            $order->items()->saveMany($items);

            return $order->load('items');
        });
    }

    /**
     * @throws \InvalidArgumentException
     * @throws \Throwable
     */
    public function updateOrderStatus(int $orderId, string $newStatus): Order
    {
        $order = $this->repository->find($orderId);
        
        if (!$order) {
            throw new \RuntimeException("Order not found: {$orderId}");
        }

        // Validate transition
        $order->transitionTo($newStatus);

        return $order->load('items');
    }

    /**
     * Atomically apply a coupon, preventing race conditions.
     */
    public function tryApplyCoupon(?string $code, float $subtotal): ?array
    {
        if (!$code) {
            return ['type' => 'error', 'message' => 'No se proporcionó un cupón'];
        }

        return DB::transaction(function () use ($code, $subtotal) {
            $coupon = \App\Models\Coupon::where('code', $code)
                ->lockForUpdate()
                ->first();

            if (!$coupon) {
                return ['type' => 'error', 'message' => 'Cupón no encontrado'];
            }

            // Check active
            if (!$coupon->is_active) {
                return ['type' => 'error', 'message' => 'Este cupón está desactivado'];
            }

            // Check time window
            $now = now();
            if ($coupon->starts_at && $coupon->starts_at->isAfter($now)) {
                return ['type' => 'error', 'message' => 'Este cupón aún no está activo'];
            }
            if ($coupon->expires_at && $coupon->expires_at->isBefore($now)) {
                return ['type' => 'error', 'message' => 'Este cupón ha expirado'];
            }

            // Check usage limit (global)
            if ($coupon->usage_limit && $coupon->used_count >= $coupon->usage_limit) {
                return ['type' => 'error', 'message' => 'Este cupón ya fue usado el límite de veces'];
            }

            // Check minimum order amount
            if ($coupon->min_order_amount && $subtotal < $coupon->min_order_amount) {
                return [
                    'type' => 'error',
                    'message' => "El monto mínimo para este cupón es \${$coupon->min_order_amount}"
                ];
            }

            // Atomically increment used_count to prevent race condition
            $updated = \DB::table('coupons')
                ->where('id', $coupon->id)
                ->where(function ($q) use ($coupon) {
                    $q->whereNull('usage_limit')
                      ->orWhereColumn('usage_limit', '>', 'used_count');
                })
                ->increment('used_count');

            if ($updated === 0) {
                return ['type' => 'error', 'message' => 'Este cupón ya no está disponible'];
            }

            // Recalculate the coupon fresh after increment
            $coupon->refresh();

            $discount = 0;
            if ($coupon->type === 'percentage') {
                $discount = $subtotal * ($coupon->value / 100);
                if ($coupon->max_discount && $discount > $coupon->max_discount) {
                    $discount = $coupon->max_discount;
                }
            } else {
                $discount = min($coupon->value, $subtotal);
            }

            return [
                'type' => 'success',
                'discount_type' => $coupon->type,
                'value' => $coupon->value,
                'discount_amount' => round($discount, 2),
                'code' => $code,
            ];
        });
    }

    /**
     * Atomically decrement coupon used_count on order cancellation.
     */
    public function releaseCoupon(?string $code): void
    {
        if (!$code) return;

        DB::table('coupons')
            ->where('code', $code)
            ->whereColumn('used_count', '>', 0)
            ->decrement('used_count');
    }
}
