<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class OrderAddress extends Model
{
    protected $fillable = ['order_id', 'shipping_address', 'shipping_city', 'shipping_state', 'shipping_zip_code', 'shipping_country', 'billing_address', 'billing_city', 'billing_state', 'billing_zip_code', 'billing_country'];

    public function order()
    {
        return $this->belongsTo(Order::class);
    }

    public function getFullShippingAddressAttribute()
    {
        return "{$this->shipping_address}, {$this->shipping_city}, {$this->shipping_state}, {$this->shipping_zip_code}, {$this->shipping_country}";
    }

    public function getShortShippingAddressAttribute()
    {
        return "{$this->shipping_address}, {$this->shipping_city}, {$this->shipping_state}";
    }

    public function getFullBillingAddressAttribute()
    {
        return "{$this->billing_address}, {$this->billing_city}, {$this->billing_state}, {$this->billing_zip_code}, {$this->billing_country}";
    }

    public function getShortBillingAddressAttribute()
    {
        return "{$this->billing_address}, {$this->billing_city}, {$this->billing_state}";
    }
}
