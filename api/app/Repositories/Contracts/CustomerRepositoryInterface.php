<?php

namespace App\Repositories\Contracts;

interface CustomerRepositoryInterface extends BaseRepositoryInterface
{
    public function findByEmail(string $email): ?\App\Models\Customer;
    public function search(string $term): \Illuminate\Database\Eloquent\Collection;
}
