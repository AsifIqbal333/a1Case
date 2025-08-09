<?php

namespace App\Http\Requests;

use App\Enums\CouponType;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class CouponRequest extends FormRequest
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
            'type' => ['required', Rule::enum(CouponType::class)],
            'code' => ['required', 'max:255', $this->isMethod('PUT') || $this->isMethod('PATCH') ? 'unique:coupons,code,' . $this->route('coupon')->id : 'unique:coupons,code'],
            'discount' => ['required', 'numeric', 'min:0', 'max:100'],
            'start_date' => ['required', 'date', 'after:now'],
            'end_date' => ['nullable', 'date', 'after:start_date'],
            'usage_limit' => ['nullable', 'integer'],
        ];
    }
}
