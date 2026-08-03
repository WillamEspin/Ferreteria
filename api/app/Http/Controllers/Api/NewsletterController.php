<?php

namespace App\Http\Controllers\Api;

use App\Models\StoreSetting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class NewsletterController extends BaseApiController
{
    public function subscribe(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email|max:255',
        ]);

        if ($validator->fails()) {
            return $this->error('Invalid email', 422, $validator->errors());
        }

        $email = strtolower($request->input('email'));

        $record = StoreSetting::where('key', 'newsletter_subscribers')->first();
        $subscribers = [];
        if ($record) {
            $subscribers = is_array($record->value)
                ? $record->value
                : (json_decode((string) $record->value, true) ?: []);
        }

        if (in_array($email, $subscribers, true)) {
            return $this->success(['subscribed' => true], 'Ya estás suscrito', 200);
        }

        $subscribers[] = $email;
        StoreSetting::updateOrCreate(
            ['key' => 'newsletter_subscribers'],
            ['value' => $subscribers]
        );

        return $this->success(['subscribed' => true], 'Suscripción exitosa', 201);
    }
}
