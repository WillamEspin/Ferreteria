<?php

namespace App\Repositories;

use App\Models\Tag;
use App\Repositories\Contracts\TagRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;

class TagRepository extends BaseRepository implements TagRepositoryInterface
{
    public function __construct(Tag $model)
    {
        parent::__construct($model);
    }

    public function findBySlug(string $slug): ?Tag
    {
        return $this->model->where('slug', $slug)->first();
    }

    public function findByType(string $type): Collection
    {
        return $this->model->where('type', $type)->orderBy('name')->get();
    }

    public function getForProduct(int $productId): Collection
    {
        return $this->model->whereHas('products', function ($q) use ($productId) {
            $q->where('products.id', $productId);
        })->get();
    }
}
