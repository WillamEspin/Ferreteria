<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class TagRequest extends FormRequest
{
    public function rules(): array
    {
        $rules = [
            'name' => 'required|string|max:255',
            'slug' => 'required|string|unique:tags',
            'type' => 'nullable|string|max:50',
        ];

        if ($this->isMethod('PUT') || $this->isMethod('PATCH')) {
            $rules['slug'] = 'string|max:255|unique:tags,slug,' . $this->route('id');
            $rules['name'] = 'string|max:255';
        }

        return $rules;
    }
}
