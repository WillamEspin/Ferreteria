<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\CouponRequest;
use App\Http\Resources\CouponResource;
use App\Services\CouponService;
use Illuminate\Http\JsonResponse;

class CouponController extends BaseApiController
{
    public function __construct(
        protected CouponService $couponService
    ) {}

    public function index(): JsonResponse
    {
        $coupons = $this->couponService->all();
        return $this->success(CouponResource::collection($coupons));
    }

    public function show(int $id): JsonResponse
    {
        $coupon = $this->couponService->find($id);
        if (!$coupon) {
            return $this->error('Coupon not found', 404);
        }
        return $this->success(new CouponResource($coupon));
    }

    public function store(CouponRequest $request): JsonResponse
    {
        $validated = $request->validated();

        $coupon = $this->couponService->create($validated);
        return $this->success(new CouponResource($coupon), 'Coupon created', 201);
    }

    public function update(CouponRequest $request, int $id): JsonResponse
    {
        $validated = $request->validated();

        $coupon = $this->couponService->update($id, $validated);
        return $this->success(new CouponResource($coupon), 'Coupon updated');
    }

    public function destroy(int $id): JsonResponse
    {
        $this->couponService->delete($id);
        return $this->success(null, 'Coupon deleted');
    }

    public function validate(string $code, \Illuminate\Http\Request $request): JsonResponse
    {
        $subtotal = $request->input('subtotal', 0);
        
        $result = app(\App\Services\OrderService::class)->tryApplyCoupon($code, (float) $subtotal);
        
        if ($result['type'] === 'error') {
            return $this->error($result['message'], 422);
        }

        return $this->success([
            'discount' => $result['discount_amount'],
            'type' => $result['discount_type'],
            'value' => $result['value'],
        ]);
    }
}
