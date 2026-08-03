<?php

namespace App\Services;

use App\Repositories\Contracts\TagRepositoryInterface;
use App\Services\Contracts\BaseServiceInterface;
use Illuminate\Database\Eloquent\Collection;

class TagService extends BaseService implements BaseServiceInterface
{
    public function __construct(
        TagRepositoryInterface $repository
    ) {
        parent::__construct($repository);
    }

    public function findBySlug(string $slug): ?\App\Models\Tag
    {
        return $this->repository->findBySlug($slug);
    }

    public function findByType(string $type): Collection
    {
        return $this->repository->findByType($type);
    }

    public function getForProduct(int $productId): Collection
    {
        return $this->repository->getForProduct($productId);
    }
}
