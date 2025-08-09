<?php

namespace App\Models;

use App\Enums\CouponType;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Coupon extends Model
{
    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = ['type', 'name', 'code', 'description', 'discount', 'usage_limit', 'start_date', 'end_date', 'active'];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'start_date' => 'datetime',
            'end_date' => 'datetime',
            'active' => 'boolean',
        ];
    }

    /**
     * Get coupon's used order.
     */
    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }

    public function getFormattedCodeAttribute(): string
    {
        if ($this->type === CouponType::PERCENTAGE->value) {
            return "{$this->code} ({$this->discount}% off)";
        }

        if ($this->type === CouponType::FIXED->value) {
            return "{$this->code} (\${$this->discount} off)";
        }

        return $this->code;
    }

    public function getFormattedDiscountAttribute(): string
    {
        if ($this->type === CouponType::PERCENTAGE->value) {
            return "({$this->discount}% off)";
        }

        if ($this->type === CouponType::FIXED->value) {
            return "(\${$this->discount} off)";
        }

        return $this->discount;
    }
}
