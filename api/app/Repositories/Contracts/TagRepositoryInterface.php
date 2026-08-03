<?php

namespace App\Repositories\Contracts;

interface TagRepositoryInterface extends BaseRepositoryInterface
{
    public function findBySlug(string $slug): ?\App\Models\Tag;
    public function findByType(string $type): \Illuminate\Database\Eloquent\Collection;
    public function getForProduct(int $productId): \Illuminate\Database\Eloquent\Collection;
}
