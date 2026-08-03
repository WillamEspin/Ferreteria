<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('store_settings', function (Blueprint $table) {
            $table->id();
            $table->string('key')->unique();
            $table->json('value');
            $table->timestamps();
        });

        DB::table('store_settings')->insert([
            ['key' => 'header', 'value' => json_encode([
                'logo' => ['url' => '', 'width' => 180, 'height' => 60],
                'site_name' => 'Ferretería',
                'font_family' => 'Inter, system-ui, sans-serif',
                'background_color' => '#ffffff',
                'text_color' => '#374151',
                'hover_color' => '#ff6f00',
                'is_sticky' => true,
                'show_search' => true,
                'layout' => 'centered',
                'navigation' => [
                    ['label' => 'Inicio', 'link' => '/', 'order' => 0],
                    ['label' => 'Productos', 'link' => '/products', 'order' => 1],
                    ['label' => 'Ofertas', 'link' => '/offers', 'order' => 2],
                    ['label' => 'Marcas', 'link' => '/brands', 'order' => 3],
                    ['label' => 'Contacto', 'link' => '/contact', 'order' => 4],
                ],
            ]), 'created_at' => now(), 'updated_at' => now()],
            ['key' => 'footer', 'value' => json_encode([
                'background_color' => '#111827',
                'text_color' => '#d1d5db',
                'title_color' => '#ffffff',
                'link_color' => '#9ca3af',
                'link_hover_color' => '#ff6f00',
                'font_family' => 'Inter, system-ui, sans-serif',
                'columns' => [
                    [
                        'title' => 'Ferretería',
                        'type' => 'about',
                        'content' => 'Tu ferretería de confianza con los mejores precios y la más amplia variedad de productos para el hogar y la construcción.',
                        'order' => 0,
                    ],
                    [
                        'title' => 'Enlaces rápidos',
                        'type' => 'links',
                        'items' => [
                            ['label' => 'Productos', 'link' => '/products'],
                            ['label' => 'Ofertas', 'link' => '/offers'],
                            ['label' => 'Marcas', 'link' => '/brands'],
                            ['label' => 'Contacto', 'link' => '/contact'],
                        ],
                        'order' => 1,
                    ],
                    [
                        'title' => 'Contacto',
                        'type' => 'contact',
                        'phone' => '+52 555 123 4567',
                        'email' => 'info@ferreteria.com',
                        'address' => 'Ciudad de México, CDMX',
                        'order' => 2,
                    ],
                    [
                        'title' => 'Síguenos',
                        'type' => 'social',
                        'show_newsletter' => true,
                        'newsletter_placeholder' => 'Tu email',
                        'newsletter_button' => 'Suscribir',
                        'social_links' => [
                            ['platform' => 'facebook', 'url' => '#', 'icon' => 'facebook'],
                            ['platform' => 'twitter', 'url' => '#', 'icon' => 'twitter'],
                            ['platform' => 'instagram', 'url' => '#', 'icon' => 'instagram'],
                        ],
                        'order' => 3,
                    ],
                ],
                'copyright_text' => '© 2026 Ferretería. Todos los derechos reservados.',
                'show_copyright' => true,
            ]), 'created_at' => now(), 'updated_at' => now()],
        ]);
    }

    public function down(): void
    {
        Schema::dropIfExists('store_settings');
    }
};
