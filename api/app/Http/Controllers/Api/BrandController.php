<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\BrandRequest;
use App\Http\Resources\BrandResource;
use App\Services\BrandService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class BrandController extends BaseApiController
{
    public function __construct(
        protected BrandService $brandService
    ) {}

    public function index(): JsonResponse
    {
        $brands = $this->brandService->all();
        return $this->success(BrandResource::collection($brands));
    }

    public function active(): JsonResponse
    {
        $brands = app(\App\Repositories\Contracts\BrandRepositoryInterface::class)->getActive();
        return $this->success(BrandResource::collection($brands));
    }

    public function show(int $id): JsonResponse
    {
        $brand = $this->brandService->find($id);
        if (!$brand) {
            return $this->error('Brand not found', 404);
        }
        return $this->success(new BrandResource($brand));
    }

    public function uploadLogo(Request $request): JsonResponse
    {
        $request->validate([
            'file' => 'required|image|mimes:png,jpg,jpeg,svg,webp|max:2048',
        ]);

        $file = $request->file('file');
        $filename = 'brand-' . time() . '-' . Str::random(6) . '.' . $file->extension();
        $path = $file->storeAs('uploads/brands', $filename, 'public');

        return $this->success(['url' => asset('storage/' . $path)], 'Logo subido');
    }

    public function store(BrandRequest $request): JsonResponse
    {
        $validated = $request->validated();

        $brand = $this->brandService->create($validated);
        return $this->success(new BrandResource($brand), 'Brand created', 201);
    }

    public function update(BrandRequest $request, int $id): JsonResponse
    {
        $validated = $request->validated();

        $brand = $this->brandService->update($id, $validated);
        return $this->success(new BrandResource($brand), 'Brand updated');
    }

    public function destroy(int $id): JsonResponse
    {
        $this->brandService->delete($id);
        return $this->success(null, 'Brand deleted');
    }
}
