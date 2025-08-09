<?php

namespace App\Http\Controllers\Website;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OrderSummaryController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request, string $order)
    {
        $order = Order::query()
            ->with(['products.product.model', 'products.product.design.images', 'products.productColor.color'])
            ->where('uuid', $order)
            ->firstOrFail();

        $price = number_format($order->total_price, 2);
        $data = [
            'order_number' => $order->number,
            'tracking_number' => $order->tracking_number,
            'total' => "$$price",
            'status' => ucfirst($order->status),
            'payment_method' => ucwords(str_replace('-', ' ', $order->payment_method)),
            'shipping_method' => ucwords(str_replace('-', ' ', $order->shipping_method)),
            'date' => $order->created_at->format('d M Y, H:i:A'),
            'products' => $order->products->map(fn($product) => [
                'id' => $product->id,
                'name' => $product->product->model->name . '(' . $product->product->design->name . ')',
                'image' => $product->product->design->images()->count() > 1 ? asset($product->product->design->images()->latest()->skip(1)->first()?->file_path) : asset($product->product->design->images->first()?->file_path),
                'quantity' => $product->quantity,
            ]),
        ];

        return Inertia::render('website/summary', [
            'order' => $data,
        ]);
    }
}
