<?php

namespace App\Repositories;

use App\Models\Order;
use App\Repositories\Contracts\OrderRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Pagination\LengthAwarePaginator;

class OrderRepository extends BaseRepository implements OrderRepositoryInterface
{
    public function __construct(Order $model)
    {
        parent::__construct($model);
        $this->with = ['items', 'customer'];
    }

    public function findByNumber(string $number): ?Order
    {
        return $this->model->with($this->with)->where('order_number', $number)->first();
    }

    public function findByCustomer(int $customerId, int $perPage = 15): LengthAwarePaginator
    {
        return $this->model->with($this->with)
            ->where('customer_id', $customerId)
            ->latest()
            ->paginate($perPage);
    }

    public function getByStatus(string $status, int $perPage = 15): LengthAwarePaginator
    {
        return $this->model->with($this->with)
            ->where('status', $status)
            ->latest()
            ->paginate($perPage);
    }

    public function getPending(): Collection
    {
        return $this->model->with($this->with)
            ->whereIn('status', ['pending', 'processing'])
            ->latest()
            ->get();
    }

    public function searchAndFilter(?string $search, ?string $status, ?string $paymentStatus, int $perPage = 15): LengthAwarePaginator
    {
        $query = $this->model->with($this->with);

        if ($search) {
            $query->where('order_number', 'like', "%{$search}%");
        }

        if ($status) {
            $query->where('status', $status);
        }

        if ($paymentStatus) {
            $query->where('payment_status', $paymentStatus);
        }

        return $query->latest()->paginate($perPage);
    }
}
