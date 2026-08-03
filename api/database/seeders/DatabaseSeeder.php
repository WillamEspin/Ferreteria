<?php

namespace Database\Seeders;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Customer;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call(RoleSeeder::class);

        $admin = User::factory()->admin()->create([
            'name' => 'Admin',
            'email' => 'admin@ferreteria.test',
        ]);
        $admin->assignRole('super-admin');

        User::factory()->count(3)->create();

        Brand::factory()->count(5)->create();

        $categories = Category::factory()->count(5)->active()->create();

        $categories->each(function (Category $category) {
            Category::factory()->count(2)->active()->childOf($category)->create();
        });

        Customer::factory()->count(10)->create();

        Product::factory()->count(20)->active()->create();
        Product::factory()->count(5)->featured()->create();
        Product::factory()->count(3)->onSale()->create();
    }
}
