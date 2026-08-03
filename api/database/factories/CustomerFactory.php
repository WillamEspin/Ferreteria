<?php

namespace Database\Factories;

use App\Models\Customer;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Hash;

class CustomerFactory extends Factory
{
    protected $model = Customer::class;

    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'email' => fake()->unique()->safeEmail(),
            'password' => Hash::make('password'),
            'phone' => fake()->phoneNumber(),
            'whatsapp' => fake()->phoneNumber(),
            'document_type' => fake()->randomElement(['DNI', 'RUC', 'CE']),
            'document_number' => fake()->unique()->numerify('########'),
            'address' => [
                'street' => fake()->streetAddress(),
                'city' => fake()->city(),
                'state' => fake()->state(),
                'zip' => fake()->postcode(),
            ],
            'city' => fake()->city(),
            'state' => fake()->state(),
            'zipcode' => fake()->postcode(),
            'country' => 'Perú',
            'notes' => fake()->optional()->sentence(),
            'is_active' => true,
            'email_verified_at' => now(),
            'verification_token' => null,
        ];
    }

    public function unverified(): static
    {
        return $this->state([
            'email_verified_at' => null,
            'verification_token' => fake()->sha256(),
        ]);
    }
}
