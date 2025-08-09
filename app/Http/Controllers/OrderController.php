<?php

namespace App\Http\Controllers;

use App\Enums\OrderStatus;
use App\Models\Order;
use App\Notifications\OrderStatusUpdatedNotification;
use App\Services\OrderService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OrderController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Order::query()
            ->with(['user', 'products'])
            ->withCount('products')
            ->where('user_id', auth()->id())
            ->orderBy('created_at', 'desc');

        // Apply filters
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('number', 'like', "%{$search}%")
                    ->orWhere('tracking_number', 'like', "%{$search}%")
                    ->orWhereHas('user', function ($userQuery) use ($search) {
                        $userQuery->where('name', 'like', "%{$search}%")
                            ->orWhere('email', 'like', "%{$search}%");
                    });
            });
        }

        if ($request->filled('date_from')) {
            $query->whereDate('created_at', '>=', $request->date_from);
        }

        if ($request->filled('date_to')) {
            $query->whereDate('created_at', '<=', $request->date_to);
        }

        $orders = $query->paginate(20)->withQueryString();

        return Inertia::render('customer/orders/index', [
            'orders' => $orders,
            'filters' => $request->only(['status', 'search', 'date_from', 'date_to']),
            'orderStatuses' => [
                'pending' => OrderStatus::PENDING->value,
                'processing' => OrderStatus::PROCESSING->value,
                'dispatched' => OrderStatus::DISPATCHED->value,
                'shipped' => OrderStatus::SHIPPED->value,
                'delivered' => OrderStatus::DELIVERED->value,
                'cancelled' => OrderStatus::CANCELLED->value,
            ],
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $order)
    {
        $order = Order::query()
            ->with([
                'user',
                'products.product.brand',
                'products.product.model',
                'products.product.design',
                'products.productColor.color',
                'address',
                'logs' => fn($q) => $q->oldest(),
                'coupon'
            ])->where('uuid', $order)
            ->firstOrFail();

        return Inertia::render('customer/orders/show', [
            'order' => OrderService::arrangeOrderData($order),
        ]);
    }

    /**
     * Update the order status.
     */
    public function updateStatus(Request $request, string $order)
    {
        $order = Order::where('uuid', $order)->firstOrFail();

        $request->validate([
            'status' => 'required|in:cancelled'
        ]);

        $order->update(['status' => 'cancelled']);

        $order->logs()->create(['status' => 'cancelled']);

        // Notify the user about the status change
        $request->user()->notify(new OrderStatusUpdatedNotification($order));

        return redirect()->back()->with('success', 'Order status updated successfully.');
    }

    /**
     * Display order invoice.
     */
    public function invoice(string $order)
    {
        $order = Order::query()->where('uuid', $order)->firstOrFail();

        $order->load([
            'user',
            'products.product.brand',
            'products.product.model',
            'products.product.design',
            'products.productColor.color',
            'address',
            'coupon'
        ]);

        return Inertia::render('admin/orders/invoice', [
            'order' => OrderService::arrangeOrderData($order)
        ]);
    }

    /**
     * Export orders to CSV.
     */
    public function exportCsv(Request $request)
    {
        $query = Order::with(['user'])->where('user_id', auth()->id());

        // Apply same filters as index
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('number', 'like', "%{$search}%")
                    ->orWhere('tracking_number', 'like', "%{$search}%")
                    ->orWhereHas('user', function ($userQuery) use ($search) {
                        $userQuery->where('name', 'like', "%{$search}%")
                            ->orWhere('email', 'like', "%{$search}%");
                    });
            });
        }

        $orders = $query->orderBy('created_at', 'desc')->get();

        $csvData = [];
        $csvData[] = [
            'Order Number',
            'Customer Name',
            'Customer Email',
            'Status',
            'Total Price',
            'Payment Method',
            'Shipping Method',
            'Created At'
        ];

        foreach ($orders as $order) {
            $csvData[] = [
                $order->number,
                $order->user->name,
                $order->user->email,
                ucfirst($order->status),
                $order->total_price,
                ucfirst(str_replace('-', ' ', $order->payment_method)),
                ucfirst($order->shipping_method),
                $order->created_at->format('Y-m-d H:i:s'),
            ];
        }

        $filename = 'orders_export_' . now()->format('Y_m_d_His') . '.csv';

        $headers = [
            'Content-Type' => 'text/csv',
            'Content-Disposition' => "attachment; filename=\"{$filename}\"",
        ];

        $callback = function () use ($csvData) {
            $file = fopen('php://output', 'w');
            foreach ($csvData as $row) {
                fputcsv($file, $row);
            }
            fclose($file);
        };

        return response()->stream($callback, 200, $headers);
    }
}
