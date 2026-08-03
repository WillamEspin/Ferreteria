<?php

namespace App\Services;

use App\Repositories\Contracts\CustomerRepositoryInterface;
use App\Services\Contracts\BaseServiceInterface;
use Illuminate\Database\Eloquent\Collection;

class CustomerService extends BaseService implements BaseServiceInterface
{
    public function __construct(
        CustomerRepositoryInterface $repository
    ) {
        parent::__construct($repository);
    }

    public function findByEmail(string $email): ?\App\Models\Customer
    {
        return $this->repository->findByEmail($email);
    }

    public function search(string $term): Collection
    {
        return $this->repository->search($term);
    }
}
