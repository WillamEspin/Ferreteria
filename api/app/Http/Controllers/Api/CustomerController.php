<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\CustomerRequest;
use App\Http\Resources\CustomerResource;
use App\Services\CustomerService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CustomerController extends BaseApiController
{
    public function __construct(
        protected CustomerService $customerService
    ) {}

    public function index(Request $request): JsonResponse
    {
        if ($request->has('search')) {
            $customers = $this->customerService->search($request->search);
            return $this->success(CustomerResource::collection($customers));
        }

        $customers = $this->customerService->all();
        return $this->success(CustomerResource::collection($customers));
    }

    public function store(CustomerRequest $request): JsonResponse
    {
        $validated = $request->validated();

        $validated['password'] = bcrypt($validated['password']);
        $customer = $this->customerService->create($validated);
        return $this->success(new CustomerResource($customer), 'Customer created', 201);
    }

    public function show(int $id): JsonResponse
    {
        $customer = $this->customerService->find($id);
        if (!$customer) {
            return $this->error('Customer not found', 404);
        }
        $customer->loadCount('orders');
        return $this->success(new CustomerResource($customer));
    }

    public function update(CustomerRequest $request, int $id): JsonResponse
    {
        $validated = $request->validated();

        $customer = $this->customerService->update($id, $validated);
        return $this->success(new CustomerResource($customer), 'Customer updated');
    }

    public function destroy(int $id): JsonResponse
    {
        $this->customerService->delete($id);
        return $this->success(null, 'Customer deleted');
    }

    public function loyalty(Request $request): JsonResponse
    {
        $customer = $request->user();
        $points = $customer->loyalty_points;

        $tiers = [
            'bronze' => ['min' => 0, 'benefits' => 'Sin beneficios especiales'],
            'silver' => ['min' => 100, 'benefits' => '5% de descuento en herramientas'],
            'gold' => ['min' => 500, 'benefits' => '10% de descuento + envío gratis'],
            'platinum' => ['min' => 1000, 'benefits' => '15% de descuento + envío gratis + atención prioritaria'],
        ];

        $nextTier = null;
        foreach ($tiers as $tier => $info) {
            if ($points < $info['min']) {
                $nextTier = ['name' => $tier, 'points_needed' => $info['min'] - $points];
                break;
            }
        }

        return response()->json(['data' => [
            'points' => $points,
            'tier' => $customer->loyalty_tier,
            'next_tier' => $nextTier,
            'tiers' => $tiers,
        ]]);
    }
}
