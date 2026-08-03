<?php

namespace App\Models;

use App\Enums\OrderStatus;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Throwable;

class Order extends Model
{
    use HasFactory;

    protected $fillable = [
        'order_number',
        'customer_id',
        'user_id',
        'status',
        'subtotal',
        'tax',
        'discount',
        'shipping_cost',
        'total',
        'payment_method',
        'payment_status',
        'shipping_method',
        'shipping_address',
        'billing_address',
        'billing',
        'notes',
        'coupon_code',
        'invoice_number',
    ];

    protected $casts = [
        'subtotal' => 'decimal:2',
        'tax' => 'decimal:2',
        'discount' => 'decimal:2',
        'shipping_cost' => 'decimal:2',
        'total' => 'decimal:2',
        'shipping_address' => 'array',
        'billing_address' => 'array',
        'billing' => 'array',
    ];

    protected function number(): Attribute
    {
        return Attribute::make(get: fn() => $this->order_number);
    }

    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    public function customer()
    {
        return $this->belongsTo(Customer::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function canTransitionTo(string $newStatus): bool
    {
        if (!is_string($this->status)) {
            $this->refresh();
        }
        
        return OrderStatus::isValidTransition($this->status, $newStatus);
    }

    /**
     * @throws Throwable
     */
    public function transitionTo(string $newStatus): bool
    {
        if (!is_string($this->status)) {
            $this->refresh();
        }
        
        if (!$this->canTransitionTo($newStatus)) {
            throw new \InvalidArgumentException(
                "Cannot transition order status from '{$this->status}' to '{$newStatus}'"
            );
        }

        return $this->update(['status' => $newStatus]);
    }
}
