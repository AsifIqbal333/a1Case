<?php

namespace App\Http\Controllers\Admin;

use App\Enums\OrderStatus;
use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class DashboardController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request)
    {
        // dd($this->topColorsByOrders());
        return Inertia::render('admin/dashboard/index', [
            'customers' => $this->getCustomers(),
            'orders' => $this->getOrders(),
            'metrics' => $this->getMetrics(),
            'chart' => [
                'ordersTrend' => $this->getOrderTrend(),
                'revenueTrend' => $this->getRevenueTrend(),
                'monthlyTrend' => $this->monthlyTrend(),
                'ordersByStatus' => $this->ordersByStatus(),
                'topBrandsByOrders' => $this->topBrandsByOrders(),
                'topModelsByOrders' => $this->topModelsByOrders(),
            ]

        ]);
    }

    private function getCustomers()
    {
        return User::query()
            ->where('role_id', UserRole::CUSTOMER->value)
            ->withCount('orders as totalOrders')
            ->withSum('orders as totalSpent', 'total_price')
            ->orderByDesc('totalSpent')
            ->take(10)
            ->get();
    }

    private function getOrders()
    {
        return Order::query()
            ->with(['user:id,name,email,phone'])
            ->latest()
            ->take(10)
            ->get();
    }

    private function getMetrics()
    {
        $metrics['totalRevenue'] = Order::whereNot('status', OrderStatus::CANCELLED)->sum('total_price');
        $metrics['totalOrders'] = Order::count();
        $metrics['totalCustomers'] = User::where('role_id', UserRole::CUSTOMER->value)->count();
        $metrics['avgOrderValue'] = $metrics['totalRevenue'] / $metrics['totalOrders'];

        return $metrics;
    }

    private function getOrderTrend()
    {
        $startDate = now()->subDays(29)->startOfDay(); // 30 days including today

        $orders = Order::query()
            ->selectRaw('DATE(created_at) as date, COUNT(*) as orders')
            ->where('status', '!=', 'cancelled')
            ->where('created_at', '>=', $startDate)
            ->groupBy(DB::raw('DATE(created_at)'))
            ->orderBy('date')
            ->get()
            ->keyBy('date');

        $data = [];

        for ($i = 0; $i < 30; $i++) {
            $date = now()->subDays(29 - $i)->startOfDay();
            $dateKey = $date->toDateString(); // 'YYYY-MM-DD'
            $formattedDate = $date->format('d M'); // '26 Apr'

            $data[] = [
                'key' => $formattedDate,
                'value' => isset($orders[$dateKey]) ? (float) $orders[$dateKey]->orders : 0,
            ];
        }

        return $data;
    }

    private function getRevenueTrend()
    {
        $startDate = now()->subDays(29)->startOfDay(); // 30 days including today

        $orders = Order::query()
            ->selectRaw('DATE(created_at) as date, SUM(total_price) as revenue')
            ->where('status', '!=', 'cancelled')
            ->where('created_at', '>=', $startDate)
            ->groupBy(DB::raw('DATE(created_at)'))
            ->orderBy('date')
            ->get()
            ->keyBy('date');

        $data = [];

        for ($i = 0; $i < 30; $i++) {
            $date = now()->subDays(29 - $i)->startOfDay();
            $dateKey = $date->toDateString(); // 'YYYY-MM-DD'
            $formattedDate = $date->format('d M'); // '26 Apr'

            $data[] = [
                'key' => $formattedDate,
                'value' => isset($orders[$dateKey]) ? (float) $orders[$dateKey]->revenue : 0,
            ];
        }

        return $data;
    }

    private function monthlyTrend()
    {
        $startDate = now()->subMonths(11)->startOfMonth();

        $orders = DB::table('orders')
            ->where('created_at', '>=', $startDate)
            ->selectRaw("YEAR(created_at) as year, MONTH(created_at) as month, COUNT(*) as value")
            ->groupByRaw('YEAR(created_at), MONTH(created_at)')
            ->orderBy('year')
            ->orderBy('month')
            ->get()
            ->keyBy(fn($item) => "{$item->year}-{$item->month}");

        $data = [];
        $now = now();

        for ($i = 11; $i >= 0; $i--) {
            $month = $now->copy()->subMonths($i);
            $indexKey = $month->format('Y-n'); // e.g., "2025-6"
            $label = $month->format('M y');      // e.g., "Jun 25"

            $data[] = [
                'key' => $label,
                'value' => isset($orders[$indexKey]) ? (int) $orders[$indexKey]->value : 0,
            ];
        }

        return $data;
    }

    private function ordersByStatus()
    {
        $orders = Order::query()
            ->select('status', DB::raw('COUNT(*) as orders'))
            ->groupBy('status')
            ->get()
            ->keyBy('status');

        $data = [];

        foreach (OrderStatus::cases() as $statusCase) {
            $status = $statusCase->value;
            $data[] = [
                'key' => ucfirst($status),
                'value' => isset($orders[$status]) ? (int) $orders[$status]->orders : 0,
            ];
        }

        return $data;
    }

    private function topBrandsByOrders()
    {
        $data = DB::table('orders')
            ->join('order_products', 'orders.id', '=', 'order_products.order_id')
            ->join('products', 'order_products.product_id', '=', 'products.id')
            ->join('designs', 'products.design_id', '=', 'designs.id')
            ->where('designs.active', true)
            ->groupBy('designs.id', 'designs.name')
            // ->select('designs.name as key', DB::raw('SUM(orders.total_price) as value'))
            ->select('designs.name as key', DB::raw('COUNT(DISTINCT orders.id) as value'))
            ->orderByDesc('value')
            ->limit(10)
            ->get();

        return $data;

    }

    private function topModelsByOrders()
    {
        $data = DB::table('orders')
            ->join('order_products', 'orders.id', '=', 'order_products.order_id')
            ->join('products', 'order_products.product_id', '=', 'products.id')
            ->join('brand_models', 'products.design_id', '=', 'brand_models.id')
            ->groupBy('brand_models.id', 'brand_models.name')
            // ->select('brand_models.name as key', DB::raw('SUM(orders.total_price) as value'))
            ->select('brand_models.name as key', DB::raw('COUNT(DISTINCT orders.id) as value'))
            ->orderByDesc('value')
            ->limit(10)
            ->get();

        return $data;

    }
}
