<?php

namespace App\Repositories;

use App\Models\Page;
use App\Repositories\Contracts\PageRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;

class PageRepository extends BaseRepository implements PageRepositoryInterface
{
    public function __construct(Page $model)
    {
        parent::__construct($model);
    }

    public function findBySlug(string $slug): ?Page
    {
        return $this->model->where('slug', $slug)->first();
    }

    public function getActive(): Collection
    {
        return $this->model->where('is_active', true)
            ->orderBy('sort_order')
            ->get();
    }

    public function getHomePage(): ?Page
    {
        return $this->model->where('is_home', true)
            ->where('is_active', true)
            ->first();
    }

    public function saveComponents(int $pageId, array $components): Page
    {
        $page = $this->find($pageId);
        if (!$page) {
            throw new \Illuminate\Database\Eloquent\ModelNotFoundException("Page not found");
        }
        $page->update(['components' => $components]);
        return $page->fresh();
    }
}
