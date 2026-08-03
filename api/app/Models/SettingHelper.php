<?php

namespace App\Models;

/**
 * Helper to get dynamic store settings values.
 */
class SettingHelper
{
    /**
     * Get a single setting value by key.
     */
    public static function get(string $key, mixed $default = null): mixed
    {
        $setting = StoreSetting::where('key', $key)->first();
        
        if (!$setting) {
            return $default;
        }

        return $setting->value ?? $default;
    }

    /**
     * Get the WhatsApp number for customer service.
     */
    public static function whatsappNumber(?string $fallback = '+52551234567'): string
    {
        $config = self::get('store_whatsapp', []);
        
        if (is_string($config)) {
            $config = json_decode($config, true) ?: [];
        }

        return $config['number'] ?? str_replace(['+', ' ', '-'], '', $fallback);
    }

    /**
     * Get the store name.
     */
    public static function storeName(?string $fallback = 'Ferretería'): string
    {
        $config = self::get('store_name', []);
        
        if (is_string($config)) {
            $config = json_decode($config, true) ?: [];
        }

        return $config['name'] ?? $fallback;
    }

    /**
     * Get the store hours configuration.
     */
    public static function storeHours(): array
    {
        $hours = self::get('store_hours', []);
        
        if (is_string($hours)) {
            $hours = json_decode($hours, true) ?: [];
        }

        return $hours ?: [
            'monday'    => ['open' => '08:00', 'close' => '18:00'],
            'tuesday'   => ['open' => '08:00', 'close' => '18:00'],
            'wednesday' => ['open' => '08:00', 'close' => '18:00'],
            'thursday'  => ['open' => '08:00', 'close' => '18:00'],
            'friday'    => ['open' => '08:00', 'close' => '18:00'],
            'saturday'  => ['open' => '08:00', 'close' => '14:00'],
            'sunday'    => null,
        ];
    }

    /**
     * Get newsletter config.
     */
    public static function newsletterConfig(): array
    {
        $config = self::get('newsletter_config', []);
        
        if (is_string($config)) {
            $config = json_decode($config, true) ?: [];
        }

        return array_merge([
            'enabled'   => false,
            'text'      => 'Suscríbete para recibir ofertas exclusivas',
            'placeholder' => 'Tu correo electrónico',
        ], $config);
    }

    /**
     * Get popup config.
     */
    public static function popupConfig(): array
    {
        $config = self::get('popup_config', []);
        
        if (is_string($config)) {
            $config = json_decode($config, true) ?: [];
        }

        return array_merge([
            'enabled'    => false,
            'title'      => '¡Primera compra con descuento!',
            'body'       => 'Usa el cupón BIENVENIDO10 para un 10% de descuento',
            'cta_text'   => 'Comprar ahora',
            'cta_link'   => '/products',
        ], $config);
    }

    /**
     * Get cookies config.
     */
    public static function cookiesConfig(): array
    {
        $config = self::get('cookies_config', []);
        
        if (is_string($config)) {
            $config = json_decode($config, true) ?: [];
        }

        return array_merge([
            'enabled'      => false,
            'title'        => 'Usamos cookies',
            'text'         => 'Este sitio utiliza cookies para mejorar tu experiencia.',
            'accept_text'  => 'Aceptar',
            'deny_text'    => 'Rechazar',
        ], $config);
    }

    /**
     * Get social links config.
     */
    public static function socialConfig(): array
    {
        $config = self::get('social_config', []);
        
        if (is_string($config)) {
            $config = json_decode($config, true) ?: [];
        }

        return array_merge([
            'facebook'  => '',
            'instagram' => '',
            'twitter'   => '',
            'youtube'   => '',
            'tiktok'    => '',
        ], $config);
    }

    /**
     * Save a setting value.
     */
    public static function set(string $key, mixed $value): StoreSetting
    {
        return StoreSetting::updateOrCreate(['key' => $key], ['value' => $value]);
    }
}
