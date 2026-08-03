<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Page extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'slug',
        'description',
        'components',
        'is_home',
        'is_active',
        'is_template',
        'meta_title',
        'meta_description',
        'meta_keywords',
        'sort_order',
        'created_by',
    ];

    protected $casts = [
        'components' => 'array',
        'is_home' => 'boolean',
        'is_active' => 'boolean',
        'is_template' => 'boolean',
    ];

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}
