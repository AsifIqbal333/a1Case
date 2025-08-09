<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class BrandResource extends JsonResource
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
            'slug' => $this->slug,
            'name' => $this->name,
            'active' => $this->active,
            'image' => asset($this->image_url),
            // 'models' => $this->models->map(fn($item) => ['id' => $item->id, 'name' => $item->name]),
            'models' => BrandModelResource::collection($this->whenLoaded('models')),
        ];
    }
}
