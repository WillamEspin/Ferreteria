<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\Product;
use App\Models\Category;
use Illuminate\Foundation\Testing\RefreshDatabase;

class ProductTest extends TestCase
{
    use RefreshDatabase;

    public function test_can_list_products()
    {
        Product::factory()->count(3)->create();

        $response = $this->getJson('/api/v1/products');

        $response->assertStatus(200)
            ->assertJsonStructure(['data' => ['*' => ['id', 'name', 'slug', 'price']]]);
    }

    public function test_can_show_product()
    {
        $product = Product::factory()->create();

        $response = $this->getJson("/api/v1/products/{$product->id}");

        $response->assertStatus(200)
            ->assertJsonStructure(['data' => ['id', 'name', 'slug', 'price']]);
    }

    public function test_can_search_products()
    {
        Product::factory()->create(['name' => 'Taladro profesional']);
        Product::factory()->create(['name' => 'Martillo de acero']);

        $response = $this->getJson('/api/v1/products/search?q=Taladro');

        $response->assertStatus(200);
    }
}
