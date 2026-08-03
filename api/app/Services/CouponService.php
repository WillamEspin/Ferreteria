<?php

namespace App\Services;

use App\Repositories\Contracts\CouponRepositoryInterface;
use App\Services\Contracts\BaseServiceInterface;
use Illuminate\Database\Eloquent\Collection;

class CouponService extends BaseService implements BaseServiceInterface
{
    public function __construct(
        CouponRepositoryInterface $repository
    ) {
        parent::__construct($repository);
    }

    public function findByCode(string $code): ?\App\Models\Coupon
    {
        return $this->repository->findByCode($code);
    }

    public function getActive(): Collection
    {
        return $this->repository->getActive();
    }

    public function getValid(): Collection
    {
        return $this->repository->getValid();
    }
}
