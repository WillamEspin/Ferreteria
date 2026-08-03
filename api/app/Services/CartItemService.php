<?php

namespace App\Services;

use App\Models\Cart;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Collection;

/**
 * CartItemService - Manages customer's shopping cart persisted in the database.
 */
class CartItemService implements \App\Services\Contracts\CartServiceInterface
{
    public function __construct() {}

    public function getCart(int $customerId): Collection
    {
        return DB::table('carts')
            ->select(
                'carts.*',
                'products.name as product_name',
                'products.sku',
                'products.price',
                'products.sale_price',
                'products.slug'
            )
            ->leftJoin('products', 'carts.product_id', '=', 'products.id')
            ->where('carts.customer_id', $customerId)
            ->get();
    }

    public function addItem(int $customerId, int $productId, int $quantity = 1): bool
    {
        $existing = DB::table('carts')
            ->where('customer_id', $customerId)
            ->where('product_id', $productId)
            ->first();

        if ($existing) {
            return DB::table('carts')
                ->where('id', $existing->id)
                ->increment('quantity', $quantity);
        }

        return DB::table('carts')->insert([
            'customer_id' => $customerId,
            'product_id'  => $productId,
            'quantity'    => $quantity,
            'created_at'  => now(),
            'updated_at'  => now(),
        ]);
    }

    public function updateItemQuantity(int $customerId, int $productId, int $quantity): bool
    {
        if ($quantity <= 0) {
            return $this->removeItem($customerId, $productId);
        }

        return DB::table('carts')
            ->where('customer_id', $customerId)
            ->where('product_id', $productId)
            ->update(['quantity' => $quantity]) > 0;
    }

    public function removeItem(int $customerId, int $productId): bool
    {
        return DB::table('carts')
            ->where('customer_id', $customerId)
            ->where('product_id', $productId)
            ->delete() > 0;
    }

    public function clearCart(int $customerId): bool
    {
        return DB::table('carts')->where('customer_id', $customerId)->delete() > 0;
    }

    public function getCartTotal(int $customerId): array
    {
        $items = $this->getCart($customerId);

        return [
            'total_items' => (int) $items->sum('quantity'),
            'subtotal'    => round(
                $items->sum(function ($item) {
                    $price = $item->sale_price ?? $item->price;
                    return $price * $item->quantity;
                }),
                2
            ),
        ];
    }

    /**
     * Merge guest cart (localStorage JSON array of slugs/ids) into customer's cart.
     */
    public function mergeGuestCart(int $customerId, array $guestItems): bool
    {
        foreach ($guestItems as $item) {
            $productId = isset($item['id']) ? $item['id'] : null;
            if (!$productId) continue;

            // Check if product exists
            $exists = DB::table('products')->where('id', $productId)->exists();
            if (!$exists) continue;

            // Add to cart, incrementing quantity if already exists
            $cartItem = DB::table('carts')
                ->where('customer_id', $customerId)
                ->where('product_id', $productId)
                ->first();

            if ($cartItem) {
                DB::table('carts')
                    ->where('id', $cartItem->id)
                    ->increment('quantity', $item['quantity'] ?? 1);
            } else {
                DB::table('carts')->insert([
                    'customer_id' => $customerId,
                    'product_id'  => $productId,
                    'quantity'    => $item['quantity'] ?? 1,
                    'created_at'  => now(),
                    'updated_at'  => now(),
                ]);
            }
        }

        return true;
    }
}
