<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\CategoryRequest;
use App\Http\Resources\CategoryResource;
use App\Services\CategoryService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class CategoryController extends BaseApiController
{
    public function __construct(
        protected CategoryService $categoryService
    ) {}

    public function index(): JsonResponse
    {
        $categories = app(\App\Repositories\Contracts\CategoryRepositoryInterface::class)->getTree();
        return $this->success(CategoryResource::collection($categories));
    }

    public function roots(): JsonResponse
    {
        $categories = app(\App\Repositories\Contracts\CategoryRepositoryInterface::class)->getRoots();
        return $this->success(CategoryResource::collection($categories));
    }

    public function show(int $id): JsonResponse
    {
        $category = $this->categoryService->find($id);
        if (!$category) {
            return $this->error('Category not found', 404);
        }
        return $this->success(new CategoryResource($category->load('children')));
    }

    public function showBySlug(string $slug): JsonResponse
    {
        $category = app(\App\Repositories\Contracts\CategoryRepositoryInterface::class)->findBySlug($slug);
        if (!$category) {
            return $this->error('Category not found', 404);
        }
        return $this->success(new CategoryResource($category->load('children')));
    }

    public function uploadImage(Request $request): JsonResponse
    {
        $request->validate([
            'file' => 'required|image|mimes:png,jpg,jpeg,svg,webp|max:2048',
        ]);

        $file = $request->file('file');
        $filename = 'category-' . time() . '-' . Str::random(6) . '.' . $file->extension();
        $path = $file->storeAs('uploads/categories', $filename, 'public');

        return $this->success(['url' => asset('storage/' . $path)], 'Imagen subida');
    }

    public function store(CategoryRequest $request): JsonResponse
    {
        $validated = $request->validated();

        $category = $this->categoryService->create($validated);
        return $this->success(new CategoryResource($category), 'Category created', 201);
    }

    public function update(CategoryRequest $request, int $id): JsonResponse
    {
        $validated = $request->validated();

        $category = $this->categoryService->update($id, $validated);
        return $this->success(new CategoryResource($category), 'Category updated');
    }

    public function destroy(int $id): JsonResponse
    {
        $this->categoryService->delete($id);
        return $this->success(null, 'Category deleted');
    }
}
