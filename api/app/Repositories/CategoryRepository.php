<?php

namespace App\Repositories;

use App\Models\Category;
use App\Repositories\Contracts\CategoryRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;

class CategoryRepository extends BaseRepository implements CategoryRepositoryInterface
{
    public function __construct(Category $model)
    {
        parent::__construct($model);
        $this->with = ['children'];
    }

    public function findBySlug(string $slug): ?Category
    {
        return $this->model->with($this->with)->where('slug', $slug)->first();
    }

    public function getRoots(): Collection
    {
        return $this->model->with($this->with)
            ->whereNull('parent_id')
            ->orderBy('sort_order')
            ->get();
    }

    public function getTree(): Collection
    {
        return $this->model->with(['children.children'])
            ->whereNull('parent_id')
            ->orderBy('sort_order')
            ->get();
    }

    public function getChildren(int $parentId): Collection
    {
        return $this->model->with($this->with)
            ->where('parent_id', $parentId)
            ->orderBy('sort_order')
            ->get();
    }

    public function getWithProductCount(): Collection
    {
        return $this->model->withCount('products')
            ->orderBy('name')
            ->get();
    }
}
