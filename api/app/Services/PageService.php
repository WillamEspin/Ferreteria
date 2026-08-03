<?php

namespace App\Services;

use App\Repositories\Contracts\PageRepositoryInterface;
use App\Services\Contracts\BaseServiceInterface;
use Illuminate\Database\Eloquent\Collection;

class PageService extends BaseService implements BaseServiceInterface
{
    public function __construct(
        PageRepositoryInterface $repository
    ) {
        parent::__construct($repository);
    }

    public function findBySlug(string $slug): ?\App\Models\Page
    {
        return $this->repository->findBySlug($slug);
    }

    public function getActive(): Collection
    {
        return $this->repository->getActive();
    }

    public function getHomePage(): ?\App\Models\Page
    {
        return $this->repository->getHomePage();
    }

    public function saveComponents(int $pageId, array $components): \App\Models\Page
    {
        return $this->repository->saveComponents($pageId, $components);
    }
}
