<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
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
            'brandId' => $this->brand_id,
            'brand' => new BrandResource($this->whenLoaded('brand')),
            'modelId' => $this->model_id,
            'model' => new BrandModelResource($this->whenLoaded('model')),
            'designId' => $this->design_id,
            'design' => new DesignResource($this->whenLoaded('design')),
            'colors' => ProductColorResource::collection($this->whenLoaded('colors')),
            'stock' => $this->whenLoaded('colors', $this->colors->sum('stock')),
            'description' => $this->description,
            'active' => $this->active,
        ];
    }
}
