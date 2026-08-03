<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $rules = [
            'sku' => 'required|string|max:50|unique:products,sku',
            'internal_code' => 'nullable|string|max:50',
            'barcode' => 'nullable|string|max:50',
            'name' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:products,slug',
            'brand_id' => 'nullable|exists:brands,id',
            'category_id' => 'nullable|exists:categories,id',
            'description_short' => 'nullable|string|max:500',
            'description_long' => 'nullable|string',
            'specs' => 'nullable|array',
            'weight' => 'nullable|numeric|min:0',
            'volume' => 'nullable|numeric|min:0',
            'color' => 'nullable|string|max:50',
            'material' => 'nullable|string|max:100',
            'voltage' => 'nullable|string|max:50',
            'power' => 'nullable|string|max:50',
            'capacity' => 'nullable|string|max:50',
            'price' => 'required|numeric|min:0',
            'sale_price' => 'nullable|numeric|min:0',
            'distributor_price' => 'nullable|numeric|min:0',
            'cost_price' => 'nullable|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'min_stock' => 'nullable|integer|min:0',
            'max_stock' => 'nullable|integer|min:0',
            'is_featured' => 'boolean',
            'status' => 'required|string|in:draft,published,archived',
            'warranty' => 'nullable|string|max:255',
            'meta_title' => 'nullable|string|max:255',
            'meta_description' => 'nullable|string|max:500',
            'meta_keywords' => 'nullable|string|max:255',
            'tag_ids' => 'nullable|array',
            'tag_ids.*' => 'integer|exists:tags,id',
        ];

        if ($this->isMethod('PUT') || $this->isMethod('PATCH')) {
            $rules['sku'] = 'required|string|max:50|unique:products,sku,' . $this->route('id');
            $rules['slug'] = 'required|string|max:255|unique:products,slug,' . $this->route('id');
        }

        return $rules;
    }
}
