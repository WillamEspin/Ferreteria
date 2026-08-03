<?php

namespace App\Repositories\Contracts;

use Illuminate\Pagination\LengthAwarePaginator;

interface ProductRepositoryInterface extends BaseRepositoryInterface
{
    public function findBySlug(string $slug): ?\App\Models\Product;
    public function findBySku(string $sku): ?\App\Models\Product;
    public function findByCategory(int $categoryId, int $perPage = 15): LengthAwarePaginator;
    public function findByBrand(int $brandId, int $perPage = 15): LengthAwarePaginator;
    public function search(string $term, int $perPage = 15): LengthAwarePaginator;
    public function getFeatured(int $limit = 10): \Illuminate\Database\Eloquent\Collection;
    public function getOnSale(int $limit = 10): \Illuminate\Database\Eloquent\Collection;
    public function getRecent(int $limit = 10): \Illuminate\Database\Eloquent\Collection;
    public function getRelated(int $productId, int $limit = 6): \Illuminate\Database\Eloquent\Collection;
    public function filter(array $filters, int $perPage = 15): LengthAwarePaginator;
    public function updateStock(int $id, int $quantity): void;
    public function getLowStock(int $threshold = 10): \Illuminate\Database\Eloquent\Collection;
}
