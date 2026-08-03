<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'sku' => $this->sku,
            'internal_code' => $this->internal_code,
            'barcode' => $this->barcode,
            'name' => $this->name,
            'slug' => $this->slug,
            'brand' => new BrandResource($this->whenLoaded('brand')),
            'category' => new CategoryResource($this->whenLoaded('category')),
            'description_short' => $this->description_short,
            'description_long' => $this->description_long,
            'specs' => $this->specs,
            'weight' => $this->weight,
            'volume' => $this->volume,
            'color' => $this->color,
            'material' => $this->material,
            'voltage' => $this->voltage,
            'power' => $this->power,
            'capacity' => $this->capacity,
            'price' => (float) $this->price,
            'sale_price' => (float) $this->sale_price,
            'distributor_price' => (float) $this->distributor_price,
            'stock' => $this->stock,
            'min_stock' => $this->min_stock,
            'is_featured' => $this->is_featured,
            'status' => $this->status,
            'warranty' => $this->warranty,
            'images' => MediaResource::collection($this->whenLoaded('images')),
            'variants' => ProductVariantResource::collection($this->whenLoaded('variants')),
            'tags' => $this->whenLoaded('tags'),
            'meta_title' => $this->meta_title,
            'meta_description' => $this->meta_description,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
