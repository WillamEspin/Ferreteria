<?php

namespace App\Repositories;

use App\Models\User;
use App\Repositories\Contracts\UserRepositoryInterface;

class UserRepository extends BaseRepository implements UserRepositoryInterface
{
    public function __construct(User $model)
    {
        parent::__construct($model);
        $this->with = ['roles'];
    }

    public function findByEmail(string $email): ?User
    {
        return $this->model->with('roles')->where('email', $email)->first();
    }

    public function updateProfile(int $id, array $data): User
    {
        $user = $this->find($id);
        if (!$user) {
            throw new \Illuminate\Database\Eloquent\ModelNotFoundException("User not found");
        }
        $user->update($data);
        return $user->fresh('roles');
    }

    public function search(string $term): \Illuminate\Database\Eloquent\Collection
    {
        return $this->model->with('roles')
            ->where('name', 'ilike', "%{$term}%")
            ->orWhere('email', 'ilike', "%{$term}%")
            ->orderBy('name')
            ->get();
    }
}
