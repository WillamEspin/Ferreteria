<?php

namespace App\Repositories;

use App\Models\Customer;
use App\Repositories\Contracts\CustomerRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;

class CustomerRepository extends BaseRepository implements CustomerRepositoryInterface
{
    public function __construct(Customer $model)
    {
        parent::__construct($model);
    }

    public function findByEmail(string $email): ?Customer
    {
        return $this->model->where('email', $email)->first();
    }

    public function search(string $term): Collection
    {
        return $this->model->where('name', 'ilike', "%{$term}%")
            ->orWhere('email', 'ilike', "%{$term}%")
            ->orWhere('phone', 'ilike', "%{$term}%")
            ->get();
    }
}
