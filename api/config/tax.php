<?php

declare(strict_types=1);

return [
    /*
    |--------------------------------------------------------------------------
    | Default Tax Rate
    |--------------------------------------------------------------------------
    | This is the default VAT (IVA) rate applied to products that don't
    | have a category-specific tax rate. In Mexico, standard rate is 16%,
    | but some items may be exempt or have reduced rates.
    */
    'default_rate' => env('TAX_DEFAULT_RATE', 0.16),

    /*
    |--------------------------------------------------------------------------
    | Category-Specific Tax Rates
    |--------------------------------------------------------------------------
    | Override the default tax rate for specific product categories.
    | Set to `null` or omit to use the default rate.
    | Example: 'electricidad' (electrical) might be 16%, while some
    | building materials could be exempt (0%).
    */
    'by_category' => [
        // Category IDs that should override the default rate
        // 'category_id' => 0.08,   // 8% reduced rate
        // 'category_id' => 0.00,   // Tax exempt
        // Uncomment and set actual category IDs as needed:
        // 'ferreteria_general' => 0.16,
        // 'herramientas_electricas' => 0.16,
        // 'materiales_de_construccion' => 0.08,
    ],

    /*
    |--------------------------------------------------------------------------
    | Tax Exempt Categories
    |--------------------------------------------------------------------------
    | List of category IDs that are fully exempt from tax in Mexico.
    */
    'exempt_categories' => [
        // Add category IDs here that are tax-exempt
    ],

    /*
    |--------------------------------------------------------------------------
    | Tax Label
    |--------------------------------------------------------------------------
    | How the tax appears on receipts and invoices.
    */
    'label' => env('TAX_LABEL', 'IVA'),

    /*
    |--------------------------------------------------------------------------
    | Show Tax Inclusive Prices
    |--------------------------------------------------------------------------
    | Whether to show prices including tax in the storefront.
    */
    'inclusive' => false,
];
