<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\BaseApiController;
use App\Http\Requests\ContactFormRequest;
use App\Jobs\ProcessContactForm;
use Illuminate\Http\JsonResponse;

class ContactController extends BaseApiController
{
    public function __construct() {}

    public function submit(ContactFormRequest $request): JsonResponse
    {
        ProcessContactForm::dispatch(
            $request->input('name'),
            $request->input('email'),
            $request->input('subject'),
            $request->input('message')
        );

        return $this->success(null, 'Mensaje enviado correctamente');
    }
}
