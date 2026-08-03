<?php

namespace Database\Factories;

use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;

class CategoryFactory extends Factory
{
    protected $model = Category::class;

    public function definition(): array
    {
        return [
            'name' => fake()->unique()->word(),
            'slug' => fn(array $attrs) => str($attrs['name'])->slug(),
            'description' => fake()->sentence(),
            'parent_id' => null,
            'icon' => null,
            'image' => null,
            'is_active' => true,
            'show_in_menu' => true,
            'meta_title' => fake()->sentence(4),
            'meta_description' => fake()->sentence(),
            'sort_order' => fake()->numberBetween(0, 100),
        ];
    }

    public function active(): static
    {
        return $this->state(['is_active' => true]);
    }

    public function childOf(Category $parent): static
    {
        return $this->state(['parent_id' => $parent->id]);
    }
}
