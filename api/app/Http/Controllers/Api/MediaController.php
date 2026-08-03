<?php

namespace App\Http\Controllers\Api;

use App\Models\Media;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class MediaController extends BaseApiController
{
    public function getProductImages(int $productId): JsonResponse
    {
        $product = Product::find($productId);
        if (!$product) {
            return $this->error('Product not found', 404);
        }

        $images = $product->images()->orderBy('sort_order')->get();
        return $this->success($images);
    }

    public function uploadProductImage(Request $request, int $productId): JsonResponse
    {
        $product = Product::find($productId);
        if (!$product) {
            return $this->error('Product not found', 404);
        }

        $request->validate([
            'file' => 'required|image|mimes:png,jpg,jpeg,svg,webp|max:2048',
            'alt' => 'nullable|string|max:255',
            'collection' => 'nullable|string|max:100',
        ]);

        if ($product->images()->count() >= 5) {
            return $this->error('Máximo 5 imágenes por producto', 422);
        }

        $file = $request->file('file');
        $filename = 'product-' . $productId . '-' . time() . '.' . $file->extension();
        $path = $file->storeAs('uploads/products', $filename, 'public');

        $url = asset('storage/' . $path);

        $media = Media::create([
            'mediable_type' => Product::class,
            'mediable_id' => $productId,
            'collection' => $request->get('collection', 'images'),
            'filename' => $filename,
            'original_filename' => $file->getClientOriginalName(),
            'mime_type' => $file->getMimeType(),
            'size' => $file->getSize(),
            'disk' => 'public',
            'path' => $path,
            'url' => $url,
            'alt' => $request->get('alt', ''),
            'sort_order' => $product->images()->count(),
        ]);

        return $this->success($media, 'Image uploaded');
    }

    public function deleteProductImage(int $productId, int $mediaId): JsonResponse
    {
        $product = Product::find($productId);
        if (!$product) {
            return $this->error('Product not found', 404);
        }

        $media = $product->images()->where('id', $mediaId)->first();
        if (!$media) {
            return $this->error('Image not found', 404);
        }

        if (Storage::disk('public')->exists($media->path)) {
            Storage::disk('public')->delete($media->path);
        }

        $media->delete();

        return $this->success(null, 'Image deleted');
    }
}