<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DesignFeature extends Model
{
    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = ['id', 'design_id', 'name', 'type', 'left_label', 'right_label', 'value', 'boolean_value'];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'boolean_value' => 'boolean',
        ];
    }
}
