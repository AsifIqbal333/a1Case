<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class BrandRequest extends FormRequest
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
        return $this->routeIs('admin.brands.store');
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
            'image' => [$this->isStore() ? 'required' : 'nullable', 'image', 'mimes:jpeg,jpg,png,gif', 'max:5120'],
            'models' => ['required', 'array'],
            'models.*.id' => ['nullable'],
            'models.*.name' => ['required', 'string', 'max:255'],
            'models.*.active' => ['required', 'boolean'],

        ];
    }

    /**
     * Get the error messages for the defined validation rules.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'models.required' => 'Each brand must have atleast one model.',
        ];
    }
}
