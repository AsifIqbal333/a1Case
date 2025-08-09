<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ContactQueryResource extends JsonResource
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
            'name' => $this->name,
            'email' => $this->email,
            'subject' => $this->subject,
            'message' => $this->message,
            'read_at' => $this->read_at?->format('d/m/Y, h:i A'),
            'created_at' => $this->created_at->format('d/m/Y, h:i A'),
            'files' => AttachmentResource::collection($this->whenLoaded('files')),
        ];
    }
}
