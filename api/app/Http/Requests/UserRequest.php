<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UserRequest extends FormRequest
{
    public function rules(): array
    {
        $rules = [
            'name' => 'required|string|max:255',
            'last_name' => 'nullable|string|max:255',
            'email' => 'required|email|max:255|unique:users',
            'phone' => 'nullable|string|max:50',
            'address' => 'nullable|string|max:255',
            'avatar' => 'nullable|string|max:255',
            'password' => 'required|string|min:6',
            'password_confirmation' => 'required_with:password|same:password',
            'role' => 'nullable|string|max:100',
            'is_active' => 'boolean',
        ];

        if ($this->isMethod('PUT') || $this->isMethod('PATCH')) {
            $rules['email'] = ['required', 'email', 'max:255', Rule::unique('users', 'email')->ignore($this->route('id'))];
            $rules['name'] = 'required|string|max:255';
            $rules['password'] = 'nullable|string|min:6';
            $rules['password_confirmation'] = 'required_with:password|same:password';
        }

        return $rules;
    }
}
