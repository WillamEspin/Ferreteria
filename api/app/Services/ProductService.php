<?php

namespace App\Services;

use App\Repositories\Contracts\ProductRepositoryInterface;
use App\Services\Contracts\BaseServiceInterface;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Pagination\LengthAwarePaginator;

class ProductService extends BaseService implements BaseServiceInterface
{
    public function __construct(
        ProductRepositoryInterface $repository
    ) {
        parent::__construct($repository);
    }

    public function findBySlug(string $slug): ?\App\Models\Product
    {
        return $this->repository->findBySlug($slug);
    }

    public function findBySku(string $sku): ?\App\Models\Product
    {
        return $this->repository->findBySku($sku);
    }

    public function findByCategory(int $categoryId, int $perPage = 15): LengthAwarePaginator
    {
        return $this->repository->findByCategory($categoryId, $perPage);
    }

    public function findByBrand(int $brandId, int $perPage = 15): LengthAwarePaginator
    {
        return $this->repository->findByBrand($brandId, $perPage);
    }

    public function search(string $term, int $perPage = 15): LengthAwarePaginator
    {
        return $this->repository->search($term, $perPage);
    }

    public function getFeatured(int $limit = 10): Collection
    {
        return $this->repository->getFeatured($limit);
    }

    public function getOnSale(int $limit = 10): Collection
    {
        return $this->repository->getOnSale($limit);
    }

    public function getRecent(int $limit = 10): Collection
    {
        return $this->repository->getRecent($limit);
    }

    public function getRelated(int $productId, int $limit = 6): Collection
    {
        return $this->repository->getRelated($productId, $limit);
    }

    public function filter(array $filters, int $perPage = 15): LengthAwarePaginator
    {
        return $this->repository->filter($filters, $perPage);
    }

    public function create(array $data): \App\Models\Product
    {
        $tagIds = $data['tag_ids'] ?? [];
        unset($data['tag_ids']);

        $product = parent::create($data);
        if (!empty($tagIds)) {
            $product->tags()->sync($tagIds);
        }

        return $product->fresh(['category', 'brand', 'images', 'tags']);
    }

    public function update(int $id, array $data): \App\Models\Product
    {
        $tagIds = $data['tag_ids'] ?? null;
        unset($data['tag_ids']);

        $product = parent::update($id, $data);
        if ($tagIds !== null) {
            $product->tags()->sync($tagIds);
        }

        return $product->fresh(['category', 'brand', 'images', 'tags']);
    }

    public function updateStock(int $id, int $quantity): void
    {
        $this->repository->updateStock($id, $quantity);
    }

    public function getLowStock(int $threshold = 10): Collection
    {
        return $this->repository->getLowStock($threshold);
    }
}
