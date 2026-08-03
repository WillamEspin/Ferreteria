<?php

namespace App\Repositories\Contracts;

interface PageRepositoryInterface extends BaseRepositoryInterface
{
    public function findBySlug(string $slug): ?\App\Models\Page;
    public function getActive(): \Illuminate\Database\Eloquent\Collection;
    public function getHomePage(): ?\App\Models\Page;
    public function saveComponents(int $pageId, array $components): \App\Models\Page;
}
