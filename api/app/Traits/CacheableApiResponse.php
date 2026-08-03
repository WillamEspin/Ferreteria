<?php

namespace App\Traits;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

trait CacheableApiResponse
{
    protected function cacheResponse(string $key, int $ttl = 3600): mixed
    {
        return Cache::remember($key, $ttl, function () use ($key) {
            // If this is called from a controller context, we'll pass a callback
            if (isset($this->currentCallback)) {
                return call_user_func($this->currentCallback);
            }

            // Default: fetch from database cache table
            $cached = DB::table('cache')
                ->where('key', 'api.' . $key)
                ->first();

            if ($cached && isset($cached->value)) {
                $data = unserialize($cached->value);
                if (isset($data['data'])) {
                    return $data;
                }
            }

            return null;
        });
    }

    protected function invalidateCache(string $key): void
    {
        Cache::forget('api.' . $key);
    }

    protected function invalidateAllByPrefix(string $prefix = 'api/'): void
    {
        // For simplicity, flush the entire API cache in development
        if (env('APP_ENV') === 'production') {
            Cache::flush();
        } else {
            self::invalidateCache($prefix . '*');
        }
    }

    protected function getCachedProducts(int $limit = 10, string $type = 'featured'): mixed
    {
        // Get products with category and brand eager loaded
        return \App\Models\Product::query()
            ->with('category', 'brand', 'images')
            ->where('status', 'published')
            ->when($type === 'featured', fn($q) => $q->where('is_featured', true))
            ->when($type === 'on-sale', fn($q) => $q->whereNotNull('sale_price')->whereColumn('sale_price', '<', 'price'))
            ->when($type === 'recent', function ($q) {
                // Use store_settings for homepage widget
            })
            ->limit($limit)
            ->get();
    }

    protected function getCachedCategories(): mixed
    {
        return DB::table('categories')
            ->where('is_active', true)
            ->select('id', 'name', 'slug', 'parent_id', 'icon')
            ->orderBy('sort_order')
            ->get();
    }

    protected function getCachedBrands(): mixed
    {
        return DB::table('brands')
            ->where('is_active', true)
            ->select('id', 'name', 'slug', 'logo')
            ->orderBy('sort_order')
            ->get();
    }
}
