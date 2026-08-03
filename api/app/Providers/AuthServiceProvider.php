<?php

namespace App\Providers;

use Illuminate\Foundation\Support\Providers\AuthServiceProvider as ServiceProvider;
use Illuminate\Support\Facades\Gate;

class AuthServiceProvider extends ServiceProvider
{
    protected $policies = [
        \App\Models\Order::class => \App\Policies\OrderPolicy::class,
        \App\Models\Product::class => \App\Policies\ProductPolicy::class,
        \App\Models\Coupon::class => \App\Policies\CouponPolicy::class,
        \App\Models\Category::class => \App\Policies\CategoryPolicy::class,
        \App\Models\Brand::class => \App\Policies\BrandPolicy::class,
    ];

    public function boot(): void
    {
        // Gate definitions for permissions-based authorization
        Gate::define('edit-orders', fn($user) => $user->hasPermissionTo('edit-orders'));
        Gate::define('delete-orders', fn($user) => $user->hasPermissionTo('delete-orders'));
        Gate::define('cancel-orders', fn($user) => $user->hasPermissionTo('cancel-orders'));
        Gate::define('manage-orders', fn($user) => $user->hasPermissionTo('manage-orders'));
        
        Gate::define('edit-products', fn($user) => $user->hasPermissionTo('edit-products'));
        Gate::define('delete-products', fn($user) => $user->hasPermissionTo('delete-products'));
        Gate::define('create-products', fn($user) => $user->hasPermissionTo('create-products'));
        
        Gate::define('edit-coupons', fn($user) => $user->hasPermissionTo('edit-coupons'));
        Gate::define('delete-coupons', fn($user) => $user->hasPermissionTo('delete-coupons'));
        Gate::define('create-coupons', fn($user) => $user->hasPermissionTo('create-coupons'));
        
        Gate::define('edit-categories', fn($user) => $user->hasPermissionTo('edit-categories'));
        Gate::define('delete-categories', fn($user) => $user->hasPermissionTo('delete-categories'));
        Gate::define('create-categories', fn($user) => $user->hasPermissionTo('create-categories'));
        
        Gate::define('edit-brands', fn($user) => $user->hasPermissionTo('edit-brands'));
        Gate::define('delete-brands', fn($user) => $user->hasPermissionTo('delete-brands'));
        Gate::define('create-brands', fn($user) => $user->hasPermissionTo('create-brands'));

        // Customer self-service gates
        Gate::define('self-orders', function ($user, \App\Models\Order $order) {
            return $order->customer()->is($user);
        });
    }
}
