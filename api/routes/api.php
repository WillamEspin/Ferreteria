<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Aquí se registran todas las rutas API de la plataforma.
| Separadas por módulos para mantener el código organizado.
|
*/

// ============================================================
// RUTAS PÚBLICAS
// ============================================================
Route::prefix('v1')->group(function () {

    // --- Autenticación Admin ---
    Route::post('auth/login', [App\Http\Controllers\Api\AuthController::class, 'login'])->middleware('throttle:5,1');

    // --- Autenticación Clientes ---
    Route::post('auth/customer/login', [App\Http\Controllers\Api\AuthController::class, 'customerLogin'])->middleware('throttle:5,1');
    Route::post('auth/customer/register', [App\Http\Controllers\Api\AuthController::class, 'customerRegister'])->middleware('throttle:5,1');

    // --- Productos (orden crítico: rutas fijas antes de rutas con parámetros) ---
    Route::get('products/search', [App\Http\Controllers\Api\ProductController::class, 'search']);
    Route::get('products/featured', [App\Http\Controllers\Api\ProductController::class, 'featured']);
    Route::get('products/on-sale', [App\Http\Controllers\Api\ProductController::class, 'onSale']);
    Route::get('products/recent', [App\Http\Controllers\Api\ProductController::class, 'recent']);
    Route::get('products', [App\Http\Controllers\Api\ProductController::class, 'index']);
    Route::get('products/{slug}/by-slug', [App\Http\Controllers\Api\ProductController::class, 'showBySlug']);
    Route::get('products/{id}/related', [App\Http\Controllers\Api\ProductController::class, 'related']);
    Route::get('products/{product}/reviews', [App\Http\Controllers\Api\ProductController::class, 'reviews']);
    Route::get('products/{id}', [App\Http\Controllers\Api\ProductController::class, 'show']);

    // --- Categorías ---
    Route::get('categories', [App\Http\Controllers\Api\CategoryController::class, 'index']);
    Route::get('categories/roots', [App\Http\Controllers\Api\CategoryController::class, 'roots']);
    Route::get('categories/{slug}/by-slug', [App\Http\Controllers\Api\CategoryController::class, 'showBySlug']);
    Route::get('categories/{id}', [App\Http\Controllers\Api\CategoryController::class, 'show']);

    // --- Marcas ---
    Route::get('brands', [App\Http\Controllers\Api\BrandController::class, 'index']);
    Route::get('brands/active', [App\Http\Controllers\Api\BrandController::class, 'active']);
    Route::get('brands/{id}', [App\Http\Controllers\Api\BrandController::class, 'show']);

    // --- Etiquetas ---
    Route::get('tags', [App\Http\Controllers\Api\TagController::class, 'index']);

    // --- Posts (Blog) ---
    Route::get('posts', [App\Http\Controllers\Api\PostController::class, 'index']);
    Route::get('posts/{slug}/by-slug', [App\Http\Controllers\Api\PostController::class, 'showBySlug']);
    Route::get('posts/{id}', [App\Http\Controllers\Api\PostController::class, 'show']);

    // --- Newsletter ---
    Route::post('newsletter/subscribe', [App\Http\Controllers\Api\NewsletterController::class, 'subscribe']);

    // --- Páginas (Page Builder) ---
    Route::get('pages/active', [App\Http\Controllers\Api\PageController::class, 'active']);
    Route::get('pages/home', [App\Http\Controllers\Api\PageController::class, 'home']);
    Route::get('pages/{slug}/by-slug', [App\Http\Controllers\Api\PageController::class, 'showBySlug']);
    Route::put('pages/{slug}/by-slug', [App\Http\Controllers\Api\PageController::class, 'updateBySlug']);

    // --- Store Settings (Storefront) ---
    Route::get('store-settings/page/{slug}', [App\Http\Controllers\Api\StoreSettingsController::class, 'showPage']);
    Route::get('store-settings/{key}', [App\Http\Controllers\Api\StoreSettingsController::class, 'show']);

    // --- Autenticación Social ---
    Route::get('auth/customer/social/{provider}', [App\Http\Controllers\Api\AuthController::class, 'redirectToProvider']);
    Route::get('auth/customer/social/{provider}/callback', [App\Http\Controllers\Api\AuthController::class, 'handleProviderCallback']);

    // --- Verificación de Email ---
    Route::get('auth/customer/verify-email/{id}/{token}', [App\Http\Controllers\Api\AuthController::class, 'verifyEmail'])->name('customer.verify-email');

    // --- Seguimiento de pedidos ---
    Route::get('orders/{number}/tracking', [App\Http\Controllers\Api\OrderController::class, 'tracking']);

});

// ============================================================
// RUTAS PROTEGIDAS (Customer)
// ============================================================
Route::prefix('v1')->middleware(['auth:sanctum'])->group(function () {
    Route::get('auth/customer/me', [App\Http\Controllers\Api\AuthController::class, 'customerMe']);
    Route::post('auth/customer/logout', [App\Http\Controllers\Api\AuthController::class, 'customerLogout']);
    Route::post('auth/customer/verify-email/send', [App\Http\Controllers\Api\AuthController::class, 'sendVerificationEmail']);
    Route::get('orders/{number}/by-number', [App\Http\Controllers\Api\OrderController::class, 'showByNumber']);
    Route::post('orders', [App\Http\Controllers\Api\OrderController::class, 'store']);
    Route::post('products/{product}/reviews', [App\Http\Controllers\Api\ProductController::class, 'storeReview']);
    Route::get('loyalty', [App\Http\Controllers\Api\CustomerController::class, 'loyalty']);

    // --- Panel del Cliente ---
    Route::get('customer/profile', [App\Http\Controllers\Api\CustomerAccountController::class, 'profile']);
    Route::put('customer/profile', [App\Http\Controllers\Api\CustomerAccountController::class, 'updateProfile']);
    Route::get('customer/orders', [App\Http\Controllers\Api\CustomerAccountController::class, 'orders']);
    Route::get('customer/wishlist', [App\Http\Controllers\Api\CustomerAccountController::class, 'wishlist']);
    Route::post('customer/wishlist/{productId}', [App\Http\Controllers\Api\CustomerAccountController::class, 'addWishlist']);
    Route::delete('customer/wishlist/{productId}', [App\Http\Controllers\Api\CustomerAccountController::class, 'removeWishlist']);
    Route::get('customer/cart', [App\Http\Controllers\Api\CustomerAccountController::class, 'cart']);
    Route::post('customer/cart', [App\Http\Controllers\Api\CustomerAccountController::class, 'addToCart']);
    Route::put('customer/cart/sync', [App\Http\Controllers\Api\CustomerAccountController::class, 'syncCart']);
    Route::put('customer/cart/{productId}', [App\Http\Controllers\Api\CustomerAccountController::class, 'updateCart']);
    Route::delete('customer/cart/{productId}', [App\Http\Controllers\Api\CustomerAccountController::class, 'removeFromCart']);
    Route::delete('customer/cart', [App\Http\Controllers\Api\CustomerAccountController::class, 'clearCart']);
    Route::get('customer/notifications', [App\Http\Controllers\Api\CustomerAccountController::class, 'notifications']);
    Route::get('customer/notifications/unread', [App\Http\Controllers\Api\CustomerAccountController::class, 'unreadNotificationsCount']);
    Route::post('customer/notifications/{id}/read', [App\Http\Controllers\Api\CustomerAccountController::class, 'markNotificationRead']);
    Route::post('customer/notifications/read-all', [App\Http\Controllers\Api\CustomerAccountController::class, 'markAllNotificationsRead']);
});

// ============================================================
// RUTAS PROTEGIDAS (Admin)
// ============================================================
Route::prefix('v1')->middleware(['auth:sanctum'])->group(function () {

    // --- Dashboard ---
    Route::get('dashboard/stats', [App\Http\Controllers\Api\DashboardController::class, 'stats']);
    Route::get('dashboard/recent-orders', [App\Http\Controllers\Api\DashboardController::class, 'recentOrders']);
    Route::get('dashboard/top-products', [App\Http\Controllers\Api\DashboardController::class, 'topProducts']);
    Route::get('dashboard/sales-chart', [App\Http\Controllers\Api\DashboardController::class, 'salesChart']);
    Route::get('dashboard/weekly-orders', [App\Http\Controllers\Api\DashboardController::class, 'weeklyOrders']);

    // --- Auth Admin ---
    Route::post('auth/logout', [App\Http\Controllers\Api\AuthController::class, 'logout']);
    Route::get('auth/me', [App\Http\Controllers\Api\AuthController::class, 'me']);

    // --- Usuarios del sistema CRUD ---
    Route::get('users', [App\Http\Controllers\Api\UserController::class, 'index']);
    Route::post('users', [App\Http\Controllers\Api\UserController::class, 'store']);
    Route::post('users/avatar', [App\Http\Controllers\Api\UserController::class, 'uploadAvatar']);
    Route::get('users/{id}', [App\Http\Controllers\Api\UserController::class, 'show']);
    Route::put('users/{id}', [App\Http\Controllers\Api\UserController::class, 'update']);
    Route::patch('users/{id}/toggle-active', [App\Http\Controllers\Api\UserController::class, 'toggleActive']);
    Route::delete('users/{id}', [App\Http\Controllers\Api\UserController::class, 'destroy']);

    // --- Productos CRUD ---
    Route::post('products', [App\Http\Controllers\Api\ProductController::class, 'store']);
    Route::put('products/{id}', [App\Http\Controllers\Api\ProductController::class, 'update']);
    Route::delete('products/{id}', [App\Http\Controllers\Api\ProductController::class, 'destroy']);
    Route::get('products/{id}/images', [App\Http\Controllers\Api\MediaController::class, 'getProductImages']);
    Route::post('products/{id}/images', [App\Http\Controllers\Api\MediaController::class, 'uploadProductImage']);
    Route::delete('products/{id}/images/{mediaId}', [App\Http\Controllers\Api\MediaController::class, 'deleteProductImage']);

    // --- Categorías CRUD ---
    Route::post('categories/upload-image', [App\Http\Controllers\Api\CategoryController::class, 'uploadImage']);
    Route::post('categories', [App\Http\Controllers\Api\CategoryController::class, 'store']);
    Route::put('categories/{id}', [App\Http\Controllers\Api\CategoryController::class, 'update']);
    Route::delete('categories/{id}', [App\Http\Controllers\Api\CategoryController::class, 'destroy']);

    // --- Marcas CRUD ---
    Route::post('brands/upload-logo', [App\Http\Controllers\Api\BrandController::class, 'uploadLogo']);
    Route::post('brands', [App\Http\Controllers\Api\BrandController::class, 'store']);
    Route::put('brands/{id}', [App\Http\Controllers\Api\BrandController::class, 'update']);
    Route::delete('brands/{id}', [App\Http\Controllers\Api\BrandController::class, 'destroy']);

    // --- Páginas CRUD ---
    Route::get('pages', [App\Http\Controllers\Api\PageController::class, 'index']);
    Route::post('pages', [App\Http\Controllers\Api\PageController::class, 'store']);
    Route::get('pages/{id}', [App\Http\Controllers\Api\PageController::class, 'show']);
    Route::put('pages/{id}', [App\Http\Controllers\Api\PageController::class, 'update']);
    Route::post('pages/{id}/components', [App\Http\Controllers\Api\PageController::class, 'saveComponents']);
    Route::post('pages/{id}/duplicate', [App\Http\Controllers\Api\PageController::class, 'duplicate']);
    Route::delete('pages/{id}', [App\Http\Controllers\Api\PageController::class, 'destroy']);

    // --- Clientes CRUD ---
    Route::get('customers', [App\Http\Controllers\Api\CustomerController::class, 'index']);
    Route::post('customers', [App\Http\Controllers\Api\CustomerController::class, 'store']);
    Route::get('customers/{id}', [App\Http\Controllers\Api\CustomerController::class, 'show']);
    Route::put('customers/{id}', [App\Http\Controllers\Api\CustomerController::class, 'update']);
    Route::delete('customers/{id}', [App\Http\Controllers\Api\CustomerController::class, 'destroy']);

    // --- Cupones CRUD ---
    Route::get('coupons', [App\Http\Controllers\Api\CouponController::class, 'index']);
    Route::post('coupons', [App\Http\Controllers\Api\CouponController::class, 'store']);
    Route::get('coupons/{id}', [App\Http\Controllers\Api\CouponController::class, 'show']);
    Route::put('coupons/{id}', [App\Http\Controllers\Api\CouponController::class, 'update']);
    Route::delete('coupons/{id}', [App\Http\Controllers\Api\CouponController::class, 'destroy']);

    // --- Etiquetas CRUD ---
    Route::get('tags', [App\Http\Controllers\Api\TagController::class, 'index']);
    Route::post('tags', [App\Http\Controllers\Api\TagController::class, 'store']);
    Route::get('tags/{id}', [App\Http\Controllers\Api\TagController::class, 'show']);
    Route::put('tags/{id}', [App\Http\Controllers\Api\TagController::class, 'update']);
    Route::delete('tags/{id}', [App\Http\Controllers\Api\TagController::class, 'destroy']);

    // --- Posts CRUD ---
    Route::get('admin/posts', [App\Http\Controllers\Api\PostController::class, 'adminIndex']);
    Route::post('admin/posts', [App\Http\Controllers\Api\PostController::class, 'store']);
    Route::get('admin/posts/{id}', [App\Http\Controllers\Api\PostController::class, 'adminShow']);
    Route::put('admin/posts/{id}', [App\Http\Controllers\Api\PostController::class, 'update']);
    Route::delete('admin/posts/{id}', [App\Http\Controllers\Api\PostController::class, 'destroy']);

    // --- Store Settings (Admin) ---
    Route::post('store-settings/upload-logo', [App\Http\Controllers\Api\StoreSettingsController::class, 'uploadLogo']);
    Route::delete('store-settings/delete-logo', [App\Http\Controllers\Api\StoreSettingsController::class, 'deleteLogo']);
    Route::get('store-settings/pages/all', [App\Http\Controllers\Api\StoreSettingsController::class, 'allPages']);
    Route::put('store-settings/page/{slug}', [App\Http\Controllers\Api\StoreSettingsController::class, 'updatePage']);
    Route::delete('store-settings/page/{slug}', [App\Http\Controllers\Api\StoreSettingsController::class, 'deletePage']);
    Route::put('store-settings/{key}', [App\Http\Controllers\Api\StoreSettingsController::class, 'update']);

    // --- Órdenes ---
    Route::get('orders', [App\Http\Controllers\Api\OrderController::class, 'index']);
    Route::get('orders/{id}', [App\Http\Controllers\Api\OrderController::class, 'show']);
    Route::put('orders/{id}/status', [App\Http\Controllers\Api\OrderController::class, 'updateStatus']);
    Route::delete('orders/{id}', [App\Http\Controllers\Api\OrderController::class, 'destroy']);
});

// ============================================================
// RUTAS PROTEGIDAS (Customer)
// ============================================================
Route::prefix('v1')->middleware(['auth:sanctum'])->group(function () {
    Route::post('orders', [App\Http\Controllers\Api\OrderController::class, 'store']);
});

// ============================================================
// Formulario de contacto (público) + cupones validación
// ============================================================
Route::prefix('v1')->group(function () {
    Route::post('contact', [App\Http\Controllers\Api\ContactController::class, 'submit'])->name('contact.submit');
    Route::get('coupons/validate', [App\Http\Controllers\Api\CouponController::class, 'validate']);
});
