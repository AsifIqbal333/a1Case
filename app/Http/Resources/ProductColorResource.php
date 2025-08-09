<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductColorResource extends JsonResource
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
            'colorId' => $this->color_id,
            'color' => new ColorResource($this->whenLoaded('color')),
            'sku' => $this->sku,
            'stock' => $this->stock,
            'price' => $this->price,
            'active' => $this->active,
        ];
    }
}
