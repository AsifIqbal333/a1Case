<?php

namespace Database\Seeders;

use App\Enums\UserRole;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

class CartSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $customer = User::factory()->create([
            'role_id' => UserRole::CUSTOMER->value,
            'name' => fake()->name(),
            'email' => fake()->unique()->safeEmail(),
            'phone' => fake()->phoneNumber(),
            'password' => Hash::make('password'),
        ]);

        $product = Product::with(['colors'])->first();
        $color = $product->colors->first();

        // If no product or color is found, we can skip adding to the cart
        if (!$product && $color) {
            return;
        }

        $customer->carts()->create([
            'session_id' => session()->getId(),
            'product_id' => $product->id,
            'color_id' => $color->id,
            'price' => $color->price,
            'quantity' => 2,
        ]);
    }
}
