<?php

namespace App\Tools;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

class SitemapGenerator
{
    public static function buildHtml(int $ttl = 3600): string
    {
        return Cache::remember('sitemap.html', $ttl, function () {
            $products = DB::table('products')
                ->where('status', 'published')
                ->select(['slug', 'updated_at'])
                ->get();

            $categories = DB::table('categories')
                ->where('is_active', true)
                ->select(['slug', 'updated_at'])
                ->get();

            $brands = DB::table('brands')
                ->where('is_active', true)
                ->select(['slug', 'updated_at'])
                ->get();

            $pages = DB::table('pages')
                ->where('is_active', true)
                ->select(['slug', 'updated_at'])
                ->get();

            $urls = self::formatUrls($products, $categories, $brands, $pages);
            
            return '<?xml version="1.0" encoding="UTF-8"?>' . "\n" .
                   '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n" .
                   $urls .
                   '</urlset>';
        });
    }

    protected static function formatUrls($products, $categories, $brands, $pages): string
    {
        $html = '';

        // Homepage (high priority)
        $now = now()->toIso8601String();
        $html .= '  <url>' . "\n" .
                  "    <loc>https://ferreteria.com/</loc>\n" .
                  "    <lastmod>{$now}</lastmod>\n" .
                  '    <changefreq>daily</changefreq>' . "\n" .
                  '    <priority>1.0</priority>' . "\n" .
                  '  </url>' . "\n";

        // Products (high priority)
        foreach ($products as $product) {
            $lastModified = $product->updated_at ? $product->updated_at->toIso8601String() : $now;
            $html .= '  <url>' . "\n" .
                      "    <loc>https://ferreteria.com/products/{$product->slug}</loc>\n" .
                      "    <lastmod>{$lastModified}</lastmod>\n" .
                      '    <changefreq>daily</changefreq>' . "\n" .
                      '    <priority>0.8</priority>' . "\n" .
                      '  </url>' . "\n";
        }

        // Categories (medium priority)
        foreach ($categories as $category) {
            $lastModified = $category->updated_at ? $category->updated_at->toIso8601String() : $now;
            $html .= '  <url>' . "\n" .
                      "    <loc>https://ferreteria.com/categories/{$category->slug}</loc>\n" .
                      "    <lastmod>{$lastModified}</lastmod>\n" .
                      '    <changefreq>weekly</changefreq>' . "\n" .
                      '    <priority>0.7</priority>' . "\n" .
                      '  </url>' . "\n";
        }

        // Brands (medium priority)
        foreach ($brands as $brand) {
            $lastModified = $brand->updated_at ? $brand->updated_at->toIso8601String() : $now;
            $html .= '  <url>' . "\n" .
                      "    <loc>https://ferreteria.com/brands/{$brand->slug}</loc>\n" .
                      "    <lastmod>{$lastModified}</lastmod>\n" .
                      '    <changefreq>weekly</changefreq>' . "\n" .
                      '    <priority>0.6</priority>' . "\n" .
                      '  </url>' . "\n";
        }

        // Pages (low priority)
        foreach ($pages as $page) {
            $lastModified = $page->updated_at ? $page->updated_at::toIso8601String() : $now;
            $html .= '  <url>' . "\n" .
                      "    <loc>https://ferreteria.com/page/{$page->slug}</loc>\n" .
                      "    <lastmod>{$lastModified}</lastmod>\n" .
                      '    <changefreq>monthly</changefreq>' . "\n" .
                      '    <priority>0.5</priority>' . "\n" .
                      '  </url>' . "\n";
        }

        return $html;
    }
}
