<?php

namespace App\Services\Contracts;

interface CartServiceInterface
{
    public function getCart(int $customerId): \Illuminate\Support\Collection;
    public function addItem(int $customerId, int $productId, int $quantity = 1): bool;
    public function updateItemQuantity(int $customerId, int $productId, int $quantity): self;
    public function removeItem(int $customerId, int $productId): bool;
    public function clearCart(int $customerId): bool;
    public function getCartTotal(int $customerId): array;
}
