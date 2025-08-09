<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CouponResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'type' => $this->type,
            'code' => $this->code,
            'name' => $this->formatted_code,
            'discount' => $this->discount,
            'formatted_discount' => $this->formatted_discount,
            'start_date' => $this->start_date->toDateString(),
            'end_date' => $this->end_date ? $this->end_date->toDateString() : '-',
            'usageLimit' => $this->usage_limit,
            'usage' => $this->orders_count ?? 0,
            'active' => $this->active,
        ];
    }
}
