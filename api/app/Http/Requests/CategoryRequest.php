<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CategoryRequest extends FormRequest
{
    public function rules(): array
    {
        $rules = [
            'name' => 'required|string|max:255',
            'slug' => 'required|string|unique:categories',
            'parent_id' => 'nullable|exists:categories,id',
            'icon' => 'nullable|string',
            'image' => 'nullable|string',
            'is_active' => 'boolean',
            'description' => 'nullable|string',
            'show_in_menu' => 'boolean',
            'sort_order' => 'integer',
        ];

        if ($this->isMethod('PUT') || $this->isMethod('PATCH')) {
            $rules['slug'] = 'string|unique:categories,slug,' . $this->route('id');
            $rules['name'] = 'string|max:255';
        }

        return $rules;
    }
}
