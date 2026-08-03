<?php

namespace App\Repositories\Contracts;

use Illuminate\Pagination\LengthAwarePaginator;

interface OrderRepositoryInterface extends BaseRepositoryInterface
{
    public function findByNumber(string $number): ?\App\Models\Order;
    public function findByCustomer(int $customerId, int $perPage = 15): LengthAwarePaginator;
    public function getByStatus(string $status, int $perPage = 15): LengthAwarePaginator;
    public function getPending(): \Illuminate\Database\Eloquent\Collection;
    public function searchAndFilter(?string $search, ?string $status, ?string $paymentStatus, int $perPage = 15): LengthAwarePaginator;
}
