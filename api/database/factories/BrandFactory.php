<?php

namespace Database\Factories;

use App\Models\Brand;
use Illuminate\Database\Eloquent\Factories\Factory;

class BrandFactory extends Factory
{
    protected $model = Brand::class;

    public function definition(): array
    {
        return [
            'name' => fake()->unique()->company(),
            'slug' => fn(array $attrs) => str($attrs['name'])->slug(),
            'description' => fake()->sentence(),
            'logo' => null,
            'website' => fake()->url(),
            'is_active' => true,
            'sort_order' => fake()->numberBetween(0, 100),
        ];
    }

    public function active(): static
    {
        return $this->state(['is_active' => true]);
    }
}
