<?php

namespace Database\Factories;

use App\Models\Product;
use App\Models\Brand;
use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;

class ProductFactory extends Factory
{
    protected $model = Product::class;

    public function definition(): array
    {
        return [
            'sku' => fake()->unique()->ean13(),
            'internal_code' => fake()->unique()->bothify('INT-####'),
            'barcode' => fake()->ean13(),
            'name' => fake()->words(3, true),
            'slug' => fn(array $attrs) => str($attrs['name'])->slug(),
            'brand_id' => Brand::factory(),
            'category_id' => Category::factory(),
            'description_short' => fake()->sentence(),
            'description_long' => fake()->paragraphs(3, true),
            'specs' => ['weight' => '10kg', 'material' => 'Acero'],
            'weight' => fake()->randomFloat(2, 0.5, 50),
            'volume' => fake()->randomFloat(2, 0.1, 10),
            'color' => fake()->safeColorName(),
            'material' => fake()->randomElement(['Acero', 'Aluminio', 'Plástico', 'Madera']),
            'voltage' => fake()->randomElement(['110V', '220V', null]),
            'power' => fake()->randomElement(['500W', '1000W', '1500W', null]),
            'capacity' => fake()->randomElement(['10L', '20L', '5kg', null]),
            'price' => fake()->randomFloat(2, 10, 5000),
            'sale_price' => null,
            'distributor_price' => fake()->randomFloat(2, 5, 4000),
            'cost_price' => fake()->randomFloat(2, 5, 3000),
            'stock' => fake()->numberBetween(0, 200),
            'min_stock' => fake()->numberBetween(0, 10),
            'max_stock' => fake()->numberBetween(50, 500),
            'is_featured' => fake()->boolean(20),
            'status' => fake()->randomElement(['active', 'inactive', 'draft']),
            'warranty' => fake()->randomElement(['6 meses', '1 año', '2 años', null]),
            'meta_title' => fake()->sentence(5),
            'meta_description' => fake()->sentence(),
            'meta_keywords' => fake()->words(5, true),
            'sort_order' => fake()->numberBetween(0, 100),
        ];
    }

    public function active(): static
    {
        return $this->state(['status' => 'active']);
    }

    public function featured(): static
    {
        return $this->state(['is_featured' => true, 'status' => 'active']);
    }

    public function onSale(): static
    {
        return $this->state(fn(array $attrs) => [
            'sale_price' => fake()->randomFloat(2, 5, $attrs['price'] * 0.8),
            'status' => 'active',
        ]);
    }
}
