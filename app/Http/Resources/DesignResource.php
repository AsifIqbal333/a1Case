<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DesignResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            "id" => $this->id,
            "slug" => $this->slug,
            "name" => $this->name,
            'active' => $this->active,
            'images' => $this->whenLoaded(
                'images',
                fn() =>
                collect($this->images)->map(fn($item) => asset($item->file_path))
            ),
            'features' => $this->whenLoaded(
                'features',
                fn() =>
                collect($this->features)->map(fn($item) => [
                    'id' => $item->id,
                    'type' => $item->type,
                    'name' => $item->name,
                    'leftLabel' => $item->left_label,
                    'rightLabel' => $item->right_label,
                    'value' => $item->value,
                    'booleanValue' => $item->boolean_value,
                ])
            ),
        ];
    }
}
