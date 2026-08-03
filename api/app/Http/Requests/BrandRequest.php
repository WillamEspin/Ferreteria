<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class BrandRequest extends FormRequest
{
    public function rules(): array
    {
        $rules = [
            'name' => 'required|string|max:255',
            'slug' => 'required|string|unique:brands',
            'logo' => 'nullable|string',
            'is_active' => 'boolean',
            'description' => 'nullable|string',
            'website' => 'nullable|url',
        ];

        if ($this->isMethod('PUT') || $this->isMethod('PATCH')) {
            $rules['slug'] = 'string|unique:brands,slug,' . $this->route('id');
            $rules['name'] = 'string|max:255';
        }

        return $rules;
    }
}
