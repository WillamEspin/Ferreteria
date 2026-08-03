<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        // Create 'settings' table only if it doesn't exist
        // (it may already be created by the original pages migration)
        if (!Schema::hasTable('settings')) {
            Schema::create('settings', function ($table) {
                $table->id();
                $table->string('key')->unique();
                $table->json('value')->nullable();
                $table->string('group_name')->default('general');
                $table->timestamps();
            });
        }

        // Seed default settings only for keys that don't exist yet
        $now = now()->toDateTimeString();

        $defaults = [
            'store_name' => ['value' => json_encode(['name' => 'Ferretería', 'tagline' => 'Tu ferretera de confianza']), 'group_name' => 'store'],
            'store_whatsapp' => ['value' => json_encode(['number' => '+52551234567']), 'group_name' => 'store'],
            'store_hours' => ['value' => json_encode([
                'monday'    => ['open' => '08:00', 'close' => '18:00'],
                'tuesday'   => ['open' => '08:00', 'close' => '18:00'],
                'wednesday' => ['open' => '08:00', 'close' => '18:00'],
                'thursday'  => ['open' => '08:00', 'close' => '18:00'],
                'friday'    => ['open' => '08:00', 'close' => '18:00'],
                'saturday'  => ['open' => '08:00', 'close' => '14:00'],
                'sunday'    => null,
            ]), 'group_name' => 'store'],
            'newsletter_config' => ['value' => json_encode([
                'enabled' => true,
                'text' => 'Suscríbete para recibir ofertas exclusivas',
                'placeholder' => 'Tu correo electrónico',
            ]), 'group_name' => 'storefront'],
            'popup_config' => ['value' => json_encode([
                'enabled' => false,
                'title' => 'Primera compra con descuento!',
                'body' => 'Usa el cupon BIENVENIDO10 para un 10% de descuento',
                'cta_text' => 'Comprar ahora',
                'cta_link' => '/products',
            ]), 'group_name' => 'storefront'],
            'cookies_config' => ['value' => json_encode([
                'enabled' => true,
                'title' => 'Usamos cookies',
                'text' => 'Este sitio utiliza cookies para mejorar tu experiencia.',
                'accept_text' => 'Aceptar',
                'deny_text' => 'Rechazar',
            ]), 'group_name' => 'storefront'],
            'social_config' => ['value' => json_encode([
                'facebook' => 'https://facebook.com/ferreteriaoficial',
                'instagram' => 'https://instagram.com/ferreteriaoficial',
                'twitter' => 'https://twitter.com/ferreteriaofic',
                'youtube' => 'https://youtube.com/@ferreteriaoficial',
                'tiktok' => '',
            ]), 'group_name' => 'storefront'],
        ];

        foreach ($defaults as $key => $data) {
            if (!DB::table('settings')->where('key', $key)->exists()) {
                DB::table('settings')->insert([
                    'key' => $key,
                    'value' => $data['value'],
                    'group_name' => $data['group_name'],
                    'created_at' => $now,
                    'updated_at' => $now,
                ]);
            }
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('settings')) {
            Schema::dropIfExists('settings');
        }
    }
};
