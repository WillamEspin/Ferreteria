<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CustomerRequest extends FormRequest
{
    public function rules(): array
    {
        $rules = [
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255|unique:customers',
            'phone' => 'nullable|string|max:50',
            'password' => 'nullable|string|min:6',
            'whatsapp' => 'nullable|string|max:50',
            'document_type' => 'nullable|in:CC,CE,NIT,RUT,PAS',
            'document_number' => 'nullable|string|max:50',
            'address' => 'nullable|array',
            'city' => 'nullable|string|max:100',
            'state' => 'nullable|string|max:100',
            'zipcode' => 'nullable|string|max:20',
            'country' => 'nullable|string|max:100',
            'notes' => 'nullable|string',
            'is_active' => 'boolean',
        ];

        if ($this->isMethod('PUT') || $this->isMethod('PATCH')) {
            $rules['email'] = 'email|max:255|unique:customers,email,' . $this->route('id');
            $rules['name'] = 'string|max:255';
            $rules['password'] = 'nullable|string|min:6';
        }

        return $rules;
    }
}
