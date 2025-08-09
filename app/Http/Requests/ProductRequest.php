<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ProductRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $rules = [
            'brandId' => ['required', 'integer', 'exists:brands,id'],
            'modelId' => ['required', 'integer', 'exists:brand_models,id'],
            'designId' => ['required', 'integer', 'exists:designs,id'],
            'description' => ['required', 'string'],
            'colors' => ['required', 'array'],
            'colors.*.id' => ['nullable', 'integer', 'exists:product_colors,id'],
            'colors.*.colorId' => ['required', 'integer', 'exists:colors,id'],
            'colors.*.sku' => ['required', 'string', 'max:255'],
            'colors.*.stock' => ['required', 'integer', 'min:0'],
            'colors.*.price' => ['required', 'numeric', 'min:0'],
            'colors.*.active' => ['required', 'boolean'],
        ];

        // Dynamically add unique SKU rule
        foreach ($this->input('colors', []) as $index => $color) {
            $colorId = $color['id'] ?? null;

            $rules["colors.$index.sku"][] = $colorId
                ? Rule::unique('product_colors', 'sku')->ignore($colorId)
                : Rule::unique('product_colors', 'sku');
        }

        return $rules;
    }

    /**
     * Get custom error messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'brandId.required' => 'Brand is required.',
            'brandId.integer' => 'Brand must be a valid number.',
            'brandId.exists' => 'Selected brand does not exist.',

            'modelId.required' => 'Model is required.',
            'modelId.integer' => 'Model must be a valid number.',
            'modelId.exists' => 'Selected model does not exist.',

            'designId.required' => 'Design is required.',
            'designId.integer' => 'Design must be a valid number.',
            'designId.exists' => 'Selected design does not exist.',

            'colors.required' => 'At least one color is required.',
            'colors.array' => 'Colors must be a valid list.',

            'colors.*.id.integer' => 'Color item ID must be a number.',
            'colors.*.id.exists' => 'Selected color item does not exist.',

            'colors.*.colorId.required' => 'Color is required for each item.',
            'colors.*.colorId.integer' => 'Color must be a valid number.',
            'colors.*.colorId.exists' => 'Selected color does not exist.',

            'colors.*.sku.required' => 'SKU is required for each color.',
            'colors.*.sku.string' => 'SKU must be a valid string.',
            'colors.*.sku.max' => 'SKU cannot be more than 255 characters.',
            'colors.*.sku.unique' => 'SKU must be unique.',

            'colors.*.stock.required' => 'Stock is required for each color.',
            'colors.*.stock.integer' => 'Stock must be a valid number.',
            'colors.*.stock.min' => 'Stock cannot be less than 0.',

            'colors.*.price.required' => 'Price is required for each color.',
            'colors.*.price.numeric' => 'Price must be a valid number.',
            'colors.*.price.min' => 'Price cannot be less than 0.',

            'colors.*.active.required' => 'Status is required for each color.',
            'colors.*.active.boolean' => 'Status must be a boolean.',
        ];
    }
}
