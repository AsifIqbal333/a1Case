<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class SettingRequest extends FormRequest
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
        return [
            'return_window' => ['required', 'numeric', 'min:1'],
            'grace_period' => ['required', 'numeric', 'min:1'],
        ];
    }

    /**
     * Get custom error messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'return_window.required' => 'The return window is required.',
            'return_window.numeric' => 'The return window must be a number.',
            'return_window.min' => 'The return window must be at least 1 day.',

            'grace_period.required' => 'The grace period is required.',
            'grace_period.numeric' => 'The grace period must be a number.',
            'grace_period.min' => 'The grace period must be at least 1 day.',
        ];
    }
}
