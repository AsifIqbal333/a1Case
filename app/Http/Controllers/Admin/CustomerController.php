<?php

namespace App\Http\Controllers\Admin;

use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\OrderService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CustomerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('admin/customers/index', [
            'users' => User::query()
                ->withCount('orders')
                ->where('role_id', UserRole::CUSTOMER->value)
                ->get(),
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(User $customer)
    {
        $orders = $customer->orders()
            ->with(['products.product.brand', 'products.product.model', 'products.product.design', 'products.productColor.color', 'address', 'user', 'logs'])
            ->orderBy('created_at', 'desc')
            ->get();

        $stats = [
            'total_orders' => $orders->count(),
            'total_spent' => $orders->sum('total_price'),
            'average_order_value' => $orders->count() > 0 ? $orders->avg('total_price') : 0,
            'orders_by_status' => [
                'pending' => $orders->where('status', 'pending')->count(),
                'processing' => $orders->where('status', 'processing')->count(),
                'dispatched' => $orders->where('status', 'dispatched')->count(),
                'shipped' => $orders->where('status', 'shipped')->count(),
                'delivered' => $orders->where('status', 'delivered')->count(),
                'cancelled' => $orders->where('status', 'cancelled')->count(),
            ]
        ];

        return Inertia::render('admin/customers/show', [
            'customer' => $customer,
            'orders' => $orders->map(fn($order) => OrderService::arrangeOrderData($order)),
            'stats' => $stats,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function status(User $customer)
    {
        $customer->update(['blocked_at' => $customer->blocked_at ? null : now()]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(User $customer)
    {
        $customer->delet();
    }
}
