<?php

namespace App\Services;

use App\Repositories\Contracts\BrandRepositoryInterface;
use App\Services\Contracts\BaseServiceInterface;
use Illuminate\Database\Eloquent\Collection;

class BrandService extends BaseService implements BaseServiceInterface
{
    public function __construct(
        BrandRepositoryInterface $repository
    ) {
        parent::__construct($repository);
    }

    public function findBySlug(string $slug): ?\App\Models\Brand
    {
        return $this->repository->findBySlug($slug);
    }

    public function getActive(): Collection
    {
        return $this->repository->getActive();
    }
}
