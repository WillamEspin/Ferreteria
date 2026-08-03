<?php

namespace App\Repositories\Contracts;

interface CategoryRepositoryInterface extends BaseRepositoryInterface
{
    public function findBySlug(string $slug): ?\App\Models\Category;
    public function getRoots(): \Illuminate\Database\Eloquent\Collection;
    public function getTree(): \Illuminate\Database\Eloquent\Collection;
    public function getChildren(int $parentId): \Illuminate\Database\Eloquent\Collection;
    public function getWithProductCount(): \Illuminate\Database\Eloquent\Collection;
}
