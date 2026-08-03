<?php

namespace App\Repositories\Contracts;

interface CouponRepositoryInterface extends BaseRepositoryInterface
{
    public function findByCode(string $code): ?\App\Models\Coupon;
    public function getActive(): \Illuminate\Database\Eloquent\Collection;
    public function getValid(): \Illuminate\Database\Eloquent\Collection;
}
