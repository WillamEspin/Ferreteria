<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\ProductRequest;
use App\Http\Resources\ProductResource;
use App\Models\Review;
use App\Services\ProductService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class ProductController extends BaseApiController
{
    public function __construct(
        protected ProductService $productService
    ) {}

    public function index(Request $request): JsonResponse
    {
        $filters = $request->only([
            'category_id', 'brand_id', 'min_price', 'max_price',
            'color', 'material', 'voltage', 'in_stock', 'search',
            'sort_by', 'sort_order', 'ids',
        ]);

        $perPage = $request->get('per_page', 15);
        $products = $this->productService->filter($filters, $perPage);

        return $this->paginated(
            $products->through(fn($p) => new ProductResource($p))
        );
    }

    public function show(int $id): JsonResponse
    {
        $product = $this->productService->find($id);
        if (!$product) {
            return $this->error('Product not found', 404);
        }
        return $this->success(new ProductResource($product));
    }

    public function showBySlug(string $slug): JsonResponse
    {
        $product = $this->productService->findBySlug($slug);
        if (!$product) {
            return $this->error('Product not found', 404);
        }
        return $this->success(new ProductResource($product));
    }

    public function store(ProductRequest $request): JsonResponse
    {
        $product = $this->productService->create($request->validated());
        Cache::forget('products.featured');
        Cache::forget('products.on-sale');
        Cache::forget('products.recent');
        return $this->success(new ProductResource($product), 'Product created', 201);
    }

    public function update(ProductRequest $request, int $id): JsonResponse
    {
        $product = $this->productService->update($id, $request->validated());
        Cache::forget('products.featured');
        Cache::forget('products.on-sale');
        Cache::forget('products.recent');
        return $this->success(new ProductResource($product), 'Product updated');
    }

    public function destroy(int $id): JsonResponse
    {
        $this->productService->delete($id);
        Cache::forget('products.featured');
        Cache::forget('products.on-sale');
        Cache::forget('products.recent');
        return $this->success(null, 'Product deleted');
    }

    public function featured(): JsonResponse
    {
        $products = $this->productService->getFeatured();
        return $this->success(ProductResource::collection($products));
    }

    public function onSale(): JsonResponse
    {
        $products = $this->productService->getOnSale();
        return $this->success(ProductResource::collection($products));
    }

    public function recent(): JsonResponse
    {
        $products = $this->productService->getRecent();
        return $this->success(ProductResource::collection($products));
    }

    public function related(int $id): JsonResponse
    {
        $products = $this->productService->getRelated($id);
        return $this->success(ProductResource::collection($products));
    }

    public function search(Request $request): JsonResponse
    {
        $term = $request->get('q', '');
        $products = $this->productService->search($term, $request->get('per_page', 15));
        return $this->paginated(
            $products->through(fn($p) => new ProductResource($p))
        );
    }

    public function reviews($productId): JsonResponse
    {
        $reviews = Review::with('customer:id,name')
            ->where('product_id', $productId)
            ->where('is_approved', true)
            ->latest()
            ->get();
        return response()->json(['data' => $reviews]);
    }

    public function storeReview(Request $request, $productId): JsonResponse
    {
        $validated = $request->validate([
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'required|string|max:1000',
        ]);
        $customer = $request->user();
        $review = Review::updateOrCreate(
            ['product_id' => $productId, 'customer_id' => $customer->id],
            ['rating' => $validated['rating'], 'comment' => $validated['comment'], 'is_approved' => false]
        );
        return response()->json(['data' => $review, 'message' => 'Reseña enviada para revisión'], 201);
    }
}
