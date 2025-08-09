<?php

namespace App\Http\Controllers\Website;

use App\Enums\OrderStatus;
use App\Enums\UserRole;
use App\Events\OrderPlaced;
use App\Http\Controllers\Controller;
use App\Http\Requests\CheckoutRequest;
use App\Http\Resources\CartResource;
use App\Models\Cart;
use App\Models\Coupon;
use App\Models\Order;
use App\Models\ProductColor;
use App\Models\User;
use App\Models\UserAddress;
use App\Notifications\OrderPlacedNotification;
use App\Notifications\WelcomeNotification;
use App\Services\OrderService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use Stripe\PaymentIntent;
use Stripe\Stripe;

class CheckoutController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $carts = Cart::query()
            ->where(function ($q) {
                if (auth()->check()) {
                    $q->where('session_id', session()->getId())
                        ->orWhere('user_id', auth()->id());
                } else {
                    $q->where('session_id', session()->getId());
                }
            })
            ->with(['product.brand', 'product.design.images', 'product.model', 'product.colors', 'productColor.color'])
            ->get();

        if ($carts->count() == 0) {
            return to_route('cart.index');
        }

        return Inertia::render('website/checkout', [
            'cartItems' => CartResource::collection($carts),
            'userAddress' => UserAddress::where('user_id', auth()->user()->id)->first()
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(CheckoutRequest $request)
    {
        // validate payment identifier
        if ($request->paymentIdentifier) {
            Stripe::setApiKey(config('services.stripe.client_secret'));
            $paymentIntent = PaymentIntent::retrieve($request->paymentIdentifier);
            if ($paymentIntent->status !== "succeeded") {
                return redirect()->back()->withErrors("Invalid payment identifier from Stripe. Please try again.");
            }
        }

        try {
            DB::beginTransaction();

            $temporaryPassword = str()->random(16);
            // create or get user from email
            $user = User::firstOrCreate(
                ['email' => $request->email],
                [
                    'role_id' => UserRole::CUSTOMER->value,
                    'name' => "$request->firstName $request->lastName",
                    'phone' => $request->phone,
                    'password' => Hash::make($temporaryPassword),
                ]
            );

            // send email to user with order details
            if ($user->wasRecentlyCreated) {
                $user->notify(new WelcomeNotification($temporaryPassword));
            }

            $coupon = Coupon::select(['id'])->where('code', $request->coupon)->first();

            // create order
            $order = Order::create([
                'user_id' => $user->id,
                'number' => OrderService::generateOrderNumber(),
                'tracking_number' => OrderService::generateTrackingNumber(),
                'total_price' => $request->total,
                'status' => OrderStatus::PENDING->value,
                'payment_method' => $request->paymentMethod,
                'shipping_method' => $request->shippingMethod,
                'payment_identifier' => $request->paymentIdentifier,
                'coupon_id' => $coupon?->id,
            ]);

            // create order products from carts
            foreach ($request->cartIds as $cartId) {
                $cart = Cart::findOrFail($cartId);
                $order->products()->create([
                    'product_id' => $cart->product_id,
                    'product_color_id' => $cart->product_color_id,
                    'price' => $cart->price,
                    'quantity' => $cart->quantity,
                ]);

                // delete cart
                $cart->delete();

                // update product stock
                ProductColor::where('id', $cart->color_id)
                    ->decrement('stock', $cart->quantity);
            }

            // create order shipping address
            $order->address()->create([
                'shipping_address' => $request->shippingStreetAddress,
                'shipping_country' => $request->shippingCountry,
                'shipping_city' => $request->shippingCity,
                'shipping_state' => $request->shippingState,
                'shipping_zip_code' => $request->shippingZipCode,
                'billing_address' => $request->useDifferentBillingAddress ? $request->billingStreetAddress : $request->shippingStreetAddress,
                'billing_country' => $request->useDifferentBillingAddress ? $request->billingCountry : $request->shippingCountry,
                'billing_city' => $request->useDifferentBillingAddress ? $request->billingCity : $request->shippingCity,
                'billing_state' => $request->useDifferentBillingAddress ? $request->billingState : $request->shippingZipCode,
                'billing_zip_code' => $request->useDifferentBillingAddress ? $request->billingZipCode : $request->shippingZipCode,
            ]);

            DB::commit();

            // send order placed notification to admin
            foreach (User::where('role_id', UserRole::ADMIN->value) as $admin) {
                $admin->notify(new OrderPlacedNotification($order));
            }

            return redirect()->route('order-summary', ['order' => $order->uuid])
                ->with('success', 'Order placed successfully. Please check your email for details.');

        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->withErrors($e->getMessage());
        }
    }
}
