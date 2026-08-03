<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ContactFormRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name'     => ['required', 'string', 'max:255'],
            'email'    => ['required', 'email', 'max:255'],
            'subject'  => ['required', 'string', 'max:255'],
            'message'  => ['required', 'string', 'min:10'],
        ];
    }

    public function messages(): array
    {
        return [
            'name.required'     => 'El nombre es requerido.',
            'email.required'    => 'El correo electrónico es requerido.',
            'email.email'       => 'Ingresa un correo electrónico válido.',
            'subject.required'  => 'El asunto es requerido.',
            'message.required'  => 'El mensaje es requerido.',
            'message.min'       => 'El mensaje debe tener al menos 10 caracteres.',
        ];
    }
}
