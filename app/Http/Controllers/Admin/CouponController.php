<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\CouponRequest;
use App\Http\Resources\CouponResource;
use App\Models\Coupon;
use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CouponController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $coupons = Coupon::query()
            ->withCount('orders')
            ->get();

        return Inertia::render('admin/coupons/index', [
            'coupons' => CouponResource::collection($coupons),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('admin/coupons/upsert');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(CouponRequest $request)
    {
        $data = $request->validated();
        $data['active'] = true;
        $data['usage_limit'] = $data['usage_limit'] == 0 ? null : $data['usage_limit'];

        Coupon::create($data);

        return to_route('admin.coupons.index')->with('message', 'Coupon created successfully');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Coupon $coupon)
    {
        return Inertia::render('admin/coupons/upsert', [
            'coupon' => new CouponResource($coupon),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(CouponRequest $request, Coupon $coupon)
    {
        $data = $request->validated();
        $data['usage_limit'] = $data['usage_limit'] == 0 ? null : $data['usage_limit'];

        $coupon->update($data);

        return to_route('admin.coupons.index')->with('message', 'Coupon updated successfully');
    }

    /**
     * Update the specified resource in storage.
     */
    public function status(Coupon $coupon)
    {
        $coupon->update(['active' => !$coupon->active]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Coupon $coupon)
    {
        Order::where('coupon_id', $coupon->id)->update(['coupon_id' => null]);

        $coupon->delete();

    }
}
