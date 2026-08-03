<?php

namespace App\Repositories;

use App\Models\Product;
use App\Repositories\Contracts\ProductRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

class ProductRepository extends BaseRepository implements ProductRepositoryInterface
{
    public function __construct(Product $model)
    {
        parent::__construct($model);
        $this->with = ['category', 'brand', 'images'];
    }

    public function findBySlug(string $slug): ?Product
    {
        return $this->model->with($this->with)->where('slug', $slug)->first();
    }

    public function findBySku(string $sku): ?Product
    {
        return $this->model->with($this->with)->where('sku', $sku)->first();
    }

    public function findByCategory(int $categoryId, int $perPage = 15): LengthAwarePaginator
    {
        return $this->model->with($this->with)
            ->where('category_id', $categoryId)
            ->paginate($perPage);
    }

    public function findByBrand(int $brandId, int $perPage = 15): LengthAwarePaginator
    {
        return $this->model->with($this->with)
            ->where('brand_id', $brandId)
            ->paginate($perPage);
    }

    public function search(string $term, int $perPage = 15): LengthAwarePaginator
    {
        // PostgreSQL Full-Text Search for Spanish with relevance ranking
        return $this->model->with($this->with)
            ->where(function ($q) use ($term) {
                $q->whereRaw(
                    "to_tsvector('spanish', COALESCE(name, '')) || to_tsvector('spanish', COALESCE(description_short, '')) @@ plainto_tsquery('spanish', ?)",
                    [$term]
                );
            })
            ->orWhere('sku', 'ilike', "%{$term}%")
            ->orWhereRaw("unaccent(name) ILIKE unaccent(?)", ["%{$term}%"])
            ->orderByRaw(
                "CASE WHEN ts_rank(to_tsvector('spanish', COALESCE(name, '')), plainto_tsquery('spanish', ?)) > 0 THEN 0 ELSE 1 END",
                [$term]
            )
            ->paginate($perPage);
    }

    public function getFeatured(int $limit = 10): Collection
    {
        return Cache::remember('products.featured', 3600, function () use ($limit) {
            return $this->model->with($this->with)->where('is_featured', true)->where('status', 'published')->limit($limit)->get();
        });
    }

    public function getOnSale(int $limit = 10): Collection
    {
        return Cache::remember('products.on-sale', 3600, function () use ($limit) {
            return $this->model->with($this->with)->where('status', 'published')->whereNotNull('sale_price')->where('sale_price', '<', DB::raw('price'))->limit($limit)->get();
        });
    }

    public function getRecent(int $limit = 10): Collection
    {
        return Cache::remember('products.recent', 3600, function () use ($limit) {
            return $this->model->with($this->with)->where('status', 'published')->latest()->limit($limit)->get();
        });
    }

    public function getRelated(int $productId, int $limit = 6): Collection
    {
        $product = $this->find($productId);
        if (!$product) return collect();

        return $this->model->with($this->with)
            ->where('category_id', $product->category_id)
            ->where('id', '!=', $productId)
            ->where('status', 'published')
            ->inRandomOrder()
            ->limit($limit)
            ->get();
    }

    public function filter(array $filters, int $perPage = 15): LengthAwarePaginator
    {
        $query = $this->model->with($this->with);

        $query->where(function ($q) use ($filters) {
            $q->where('status', 'published');

            if (!empty($filters['category_id'])) {
                $q->where('category_id', $filters['category_id']);
            }
            if (!empty($filters['brand_id'])) {
                $q->where('brand_id', $filters['brand_id']);
            }
            if (!empty($filters['min_price'])) {
                $q->where('price', '>=', $filters['min_price']);
            }
            if (!empty($filters['max_price'])) {
                $q->where('price', '<=', $filters['max_price']);
            }
            if (!empty($filters['color'])) {
                $q->where('color', $filters['color']);
            }
            if (!empty($filters['material'])) {
                $q->where('material', $filters['material']);
            }
            if (!empty($filters['voltage'])) {
                $q->where('voltage', $filters['voltage']);
            }
            if (!empty($filters['in_stock'])) {
                $q->where('stock', '>', 0);
            }
            if (!empty($filters['ids'])) {
                $ids = array_filter(array_map('intval', explode(',', $filters['ids'])));
                if (!empty($ids)) {
                    $q->whereIn('id', $ids);
                }
            }
            // Full-Text Search using PostgreSQL tsvector (Spanish) with relevance ranking
            if (!empty($filters['search'])) {
                $search = $filters['search'];
                $q->where(function ($sub) use ($search) {
                    $sub->whereRaw(
                        "to_tsvector('spanish', COALESCE(name, '')) || to_tsvector('spanish', COALESCE(description_short, '')) @@ plainto_tsquery('spanish', ?)",
                        [$search]
                    )->orWhere('sku', 'ilike', "%{$search}%");
                });
            }
        });

        $allowedSortFields = ['name', 'price', 'created_at', 'stock', 'sale_price', 'updated_at'];
        $sortField = in_array($sortField = $filters['sort_by'] ?? 'created_at', $allowedSortFields) ? $sortField : 'created_at';
        $sortOrder = in_array($sortOrder = $filters['sort_order'] ?? 'desc', ['asc', 'desc']) ? $sortOrder : 'desc';
        $query->orderBy($sortField, $sortOrder);

        return $query->paginate($perPage);
    }

    public function updateStock(int $id, int $quantity): void
    {
        $this->model->where('id', $id)->decrement('stock', $quantity);
    }

    public function getLowStock(int $threshold = 10): Collection
    {
        return $this->model->with($this->with)
            ->where('stock', '<=', $threshold)
            ->where('stock', '>', 0)
            ->get();
    }
}
