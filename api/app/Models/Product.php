<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\MorphMany;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'sku',
        'internal_code',
        'barcode',
        'name',
        'slug',
        'brand_id',
        'category_id',
        'description_short',
        'description_long',
        'specs',
        'weight',
        'volume',
        'color',
        'material',
        'voltage',
        'power',
        'capacity',
        'price',
        'sale_price',
        'distributor_price',
        'cost_price',
        'stock',
        'min_stock',
        'max_stock',
        'is_featured',
        'status',
        'warranty',
        'meta_title',
        'meta_description',
        'meta_keywords',
        'sort_order',
    ];

    protected $casts = [
        'specs' => 'array',
        'weight' => 'decimal:2',
        'volume' => 'decimal:2',
        'price' => 'decimal:2',
        'sale_price' => 'decimal:2',
        'distributor_price' => 'decimal:2',
        'cost_price' => 'decimal:2',
        'stock' => 'integer',
        'min_stock' => 'integer',
        'max_stock' => 'integer',
        'is_featured' => 'boolean',
    ];

    public function brand(): BelongsTo
    {
        return $this->belongsTo(Brand::class);
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function variants(): HasMany
    {
        return $this->hasMany(ProductVariant::class);
    }

    public function images(): MorphMany
    {
        return $this->morphMany(Media::class, 'mediable');
    }

    public function tags(): BelongsToMany
    {
        return $this->belongsToMany(Tag::class);
    }

    public function orderItems(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }
}
