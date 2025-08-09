<?php

namespace App\Http\Requests;

use App\Enums\FeatureType;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class DesignRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    public function isStore(): bool
    {
        return $this->routeIs('admin.designs.store');
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'images' => [$this->isStore() ? 'required' : 'nullable', 'array'],
            'images.*' => ['image', 'mimes:jpeg,jpg,png,gif', 'max:5120'],
            'oldImages' => ['nullable', 'array'],
            'features' => ['required', 'array'],
            'features.*.id' => ['nullable', 'numeric'],
            'features.*.name' => ['required', 'string', 'max:255'],
            'features.*.type' => ['required', 'string', Rule::enum(FeatureType::class)],
            'features.*.leftLabel' => ['nullable', 'string', 'max:255'],
            'features.*.rightLabel' => ['nullable', 'string', 'max:255'],
            'features.*.value' => ['nullable', 'numeric', 'max:7'],
            'features.*.booleanValue' => ['nullable', 'boolean'],
        ];
    }
}
