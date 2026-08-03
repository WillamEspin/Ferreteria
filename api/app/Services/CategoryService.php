<?php

namespace App\Services;

use App\Repositories\Contracts\CategoryRepositoryInterface;
use App\Services\Contracts\BaseServiceInterface;
use Illuminate\Database\Eloquent\Collection;

class CategoryService extends BaseService implements BaseServiceInterface
{
    public function __construct(
        CategoryRepositoryInterface $repository
    ) {
        parent::__construct($repository);
    }

    public function findBySlug(string $slug): ?\App\Models\Category
    {
        return $this->repository->findBySlug($slug);
    }

    public function getRoots(): Collection
    {
        return $this->repository->getRoots();
    }

    public function getTree(): Collection
    {
        return $this->repository->getTree();
    }

    public function getChildren(int $parentId): Collection
    {
        return $this->repository->getChildren($parentId);
    }
}
