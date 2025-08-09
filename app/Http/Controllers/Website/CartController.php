<?php

namespace App\Http\Controllers\Website;

use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Http\Requests\CartRequest;
use App\Http\Resources\CartResource;
use App\Models\Cart;
use App\Models\Product;
use App\Models\ProductColor;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CartController extends Controller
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

        return Inertia::render('website/cart', [
            'cartItems' => CartResource::collection($carts),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(CartRequest $request)
    {
        // check if item is already in cart or not
        $alreadyCartItem = Cart::query()
            ->where(function ($q) {
                if (auth()->check()) {
                    $q->where('session_id', session()->getId())
                        ->orWhere('user_id', auth()->id());
                } else {
                    $q->where('session_id', session()->getId());
                }
            })
            ->where('product_id', $request->product_id)
            ->where('product_color_id', $request->product_color_id)
            ->first();

        // item found in cart, update quantity
        if ($alreadyCartItem) {
            $alreadyCartItem->increment('quantity', $request->quantity);
        } else {
            $product = ProductColor::find($request->product_color_id);
            // item not in cart, create new
            Cart::create([
                'session_id' => session()->getId(),
                'user_id' => $request->user()->role_id != UserRole::ADMIN->value ? auth()->id() : null,
                'product_id' => $request->product_id,
                'product_color_id' => $request->product_color_id,
                'quantity' => $request->quantity,
                'price' => $product->price
            ]);
        }

        return to_route('cart.index')->with('success', 'Product added to cart successfully');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Cart $cart)
    {
        $request->validate([
            'quantity' => ['required', 'integer', 'min:1'],
        ]);

        $cart->update(['quantity' => $request->quantity]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Cart $cart)
    {
        $cart->delete();
    }
}
