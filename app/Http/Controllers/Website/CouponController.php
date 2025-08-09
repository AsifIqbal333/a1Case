<?php

namespace App\Http\Controllers\Website;

use App\Enums\CouponType;
use App\Http\Controllers\Controller;
use App\Models\Coupon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CouponController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'coupon_code' => 'required|string|max:255',
            'total_amount' => 'required|numeric',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Coupon code is required',
                'errors' => $validator->errors()
            ], 422);
        }

        $couponCode = $request->input('coupon_code');
        $currentDate = now();

        $coupon = Coupon::query()
            ->where('code', $couponCode)
            ->where('active', true)
            ->where('start_date', '<=', $currentDate)
            ->where(function ($query) use ($currentDate) {
                $query->whereNull('end_date')
                    ->orWhere('end_date', '>=', $currentDate);
            })
            ->where(function ($query) {
                $query->whereNull('usage_limit')
                    ->orWhere('usage_limit', 0)
                    ->orWhereRaw('(SELECT COUNT(*) FROM orders WHERE orders.coupon_id = coupons.id) < usage_limit');
            })
            ->first();

        if (!$coupon) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid or expired coupon code'
            ], 422);
        }

        $discountAmount = $this->calculateDiscount($coupon, $request->input('total_amount', 0));

        return response()->json([
            'success' => true,
            'message' => 'Coupon applied successfully',
            'discount' => $discountAmount,
            'coupon' => $coupon->formatted_code,
        ]);


    }

    private function calculateDiscount($coupon, $totalAmount)
    {
        if ($coupon->type === CouponType::PERCENTAGE->value) {
            return ($totalAmount * $coupon->discount) / 100;
        }

        // (float)
        return $coupon->discount;
    }
}
