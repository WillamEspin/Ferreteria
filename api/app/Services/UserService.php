<?php

namespace App\Services;

use App\Repositories\Contracts\UserRepositoryInterface;
use App\Services\Contracts\BaseServiceInterface;
use Illuminate\Database\Eloquent\Collection;

class UserService extends BaseService implements BaseServiceInterface
{
    public function __construct(
        UserRepositoryInterface $repository
    ) {
        parent::__construct($repository);
    }

    public function findByEmail(string $email): ?\App\Models\User
    {
        return $this->repository->findByEmail($email);
    }

    public function search(string $term): Collection
    {
        return $this->repository->search($term);
    }
}
