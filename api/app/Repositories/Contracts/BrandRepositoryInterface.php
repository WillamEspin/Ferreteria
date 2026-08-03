<?php

namespace App\Repositories\Contracts;

interface BrandRepositoryInterface extends BaseRepositoryInterface
{
    public function findBySlug(string $slug): ?\App\Models\Brand;
    public function getActive(): \Illuminate\Database\Eloquent\Collection;
}
