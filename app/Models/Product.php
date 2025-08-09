<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Product extends Model
{
    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = ['brand_id', 'model_id', 'design_id', 'active', 'description'];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'created_at' => 'datetime',
            'active' => 'boolean',
        ];
    }

    /**
     * Get product's brand.
     */
    public function brand(): BelongsTo
    {
        return $this->belongsTo(Brand::class);
    }

    /**
     * Get product's brand model.
     */
    public function model(): BelongsTo
    {
        return $this->belongsTo(BrandModel::class);
    }

    /**
     * Get product's design.
     */
    public function design(): BelongsTo
    {
        return $this->belongsTo(Design::class);
    }


    /**
     * Get product's color varient.
     */
    public function colors(): HasMany
    {
        return $this->hasMany(ProductColor::class);
    }
}
