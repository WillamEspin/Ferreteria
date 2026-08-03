<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use App\Models\Customer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Laravel\Socialite\Facades\Socialite;

class AuthController extends BaseApiController
{
    public function login(LoginRequest $request): JsonResponse
    {

        if (!Auth::attempt($request->only('email', 'password'))) {
            throw ValidationException::withMessages([
                'email' => ['The provided credentials are incorrect.'],
            ]);
        }

        $user = User::where('email', $request->email)->firstOrFail();

        if (!$user->is_active) {
            Auth::logout();
            throw ValidationException::withMessages([
                'email' => ['Your account is inactive.'],
            ]);
        }

        $token = $user->createToken('auth-token')->plainTextToken;

        return $this->success([
            'user' => new UserResource($user->load('roles')),
            'token' => $token,
        ], 'Login successful');
    }

    public function logout(Request $request): JsonResponse
    {
        $request->user()->currentAccessToken()->delete();
        return $this->success(null, 'Logged out successfully');
    }

    public function me(Request $request): JsonResponse
    {
        return $this->success(new UserResource($request->user()->load('roles')));
    }

    public function customerLogin(Request $request): JsonResponse
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        $customer = Customer::where('email', $request->email)->first();

        if (!$customer || !Hash::check($request->password, $customer->password)) {
            throw ValidationException::withMessages([
                'email' => ['The provided credentials are incorrect.'],
            ]);
        }

        if (!$customer->is_active) {
            throw ValidationException::withMessages([
                'email' => ['Your account is inactive.'],
            ]);
        }

        $token = $customer->createToken('customer-token')->plainTextToken;

        return $this->success([
            'customer' => $customer,
            'token' => $token,
        ], 'Login successful');
    }

    public function customerRegister(RegisterRequest $request): JsonResponse
    {
        $validated = $request->validated();

        $validated['password'] = Hash::make($validated['password']);
        $customer = Customer::create($validated);
        $token = $customer->createToken('customer-token')->plainTextToken;

        return $this->success([
            'customer' => $customer,
            'token' => $token,
        ], 'Registration successful', 201);
    }

    public function customerMe(Request $request): JsonResponse
    {
        return $this->success($request->user());
    }

    public function customerLogout(Request $request): JsonResponse
    {
        $request->user()->currentAccessToken()->delete();
        return $this->success(null, 'Logged out successfully');
    }

    public function sendVerificationEmail(Request $request): JsonResponse
    {
        $customer = $request->user();

        if ($customer->hasVerifiedEmail()) {
            return $this->success(null, 'Email already verified');
        }

        $token = Str::random(60);
        $customer->verification_token = $token;
        $customer->save();

        $verificationUrl = url('/api/v1/auth/customer/verify-email/' . $customer->id . '/' . $token);

        Mail::send('emails.verify-customer', ['customer' => $customer, 'url' => $verificationUrl], function ($message) use ($customer) {
            $message->to($customer->email)
                ->subject('Verifica tu correo electrónico');
        });

        return $this->success(null, 'Verification email sent');
    }

    public function verifyEmail($id, $token): \Illuminate\Http\RedirectResponse
    {
        $frontendUrl = config('app.frontend_url');

        try {
            $customer = Customer::findOrFail($id);
        } catch (\Exception $e) {
            return redirect($frontendUrl . '/auth/callback?error=' . urlencode('Usuario no encontrado'));
        }

        if (!$customer->verification_token || !hash_equals((string) $customer->verification_token, (string) $token)) {
            return redirect($frontendUrl . '/auth/callback?error=' . urlencode('Enlace de verificación inválido'));
        }

        if ($customer->hasVerifiedEmail()) {
            return redirect($frontendUrl . '/auth/callback?verified=already');
        }

        $customer->markEmailAsVerified();
        $customer->verification_token = null;
        $customer->save();

        return redirect($frontendUrl . '/auth/callback?verified=ok');
    }

    public function redirectToProvider($provider): \Illuminate\Http\RedirectResponse
    {
        return Socialite::driver($provider)->stateless()->redirect();
    }

    public function handleProviderCallback($provider): \Illuminate\Http\RedirectResponse
    {
        try {
            $socialUser = Socialite::driver($provider)->stateless()->user();
        } catch (\Exception $e) {
            return redirect(config('app.frontend_url') . '/auth/callback?error=' . urlencode('Social login failed'));
        }

        $customer = Customer::where('email', $socialUser->getEmail())->first();

        if (!$customer) {
            $customer = Customer::create([
                'name' => $socialUser->getName() ?? $socialUser->getNickname(),
                'email' => $socialUser->getEmail(),
                'password' => Hash::make(Str::random(24)),
                'email_verified_at' => now(),
            ]);
        }

        $token = $customer->createToken('customer-token')->plainTextToken;

        return redirect(config('app.frontend_url') . '/auth/callback#token=' . $token);
    }
}
