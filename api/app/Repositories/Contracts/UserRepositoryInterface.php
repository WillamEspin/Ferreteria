<?php

namespace App\Repositories\Contracts;

interface UserRepositoryInterface extends BaseRepositoryInterface
{
    public function findByEmail(string $email): ?\App\Models\User;
    public function updateProfile(int $id, array $data): \App\Models\User;
    public function search(string $term): \Illuminate\Database\Eloquent\Collection;
}
