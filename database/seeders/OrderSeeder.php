<?php

namespace Database\Seeders;

use App\Enums\OrderStatus;
use App\Enums\PaymentMethod;
use App\Enums\ShippingMethod;
use App\Enums\UserRole;
use App\Models\Product;
use App\Models\ProductColor;
use App\Models\User;
use App\Services\OrderService;
use Carbon\Carbon;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class OrderSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // $orderStatus = fake()->randomElements(OrderStatus::cases(), fake()->numberBetween(2, 4));
        // foreach (collect($orderStatus) as $status) {
        //     dd($status);
        // }
        $customers = User::with('address')->where('role_id', UserRole::CUSTOMER->value)->get();

        foreach ($customers as $customer) {
            // how many orders for a customer will be created
            $orders = fake()->numberBetween(10, 20);

            for ($i = 0; $i < $orders; $i++) {
                $products = Product::with(['colors'])->inRandomOrder()->take(fake()->numberBetween(1, 3))->get();
                // create random date within current year
                $orderDate = fake()->dateTimeBetween('-10 month', 'now');

                $order = $customer->orders()->create([
                    'number' => OrderService::generateOrderNumber(),
                    'tracking_number' => OrderService::generateTrackingNumber(),
                    'total_price' => fake()->numberBetween(1000, 10000),
                    'status' => fake()->randomElement(OrderStatus::cases())->value,
                    'payment_method' => fake()->randomElement(PaymentMethod::cases())->value,
                    'shipping_method' => fake()->randomElement(ShippingMethod::cases())->value,
                    'payment_identifier' => strtolower(str()->random(30)),
                    'created_at' => $orderDate
                ]);

                $order->logs()->create([
                    'status' => OrderStatus::PENDING->value,
                    'created_at' => $orderDate
                ]);


                $order->address()->create([
                    'shipping_address' => $customer->address->shipping_address,
                    'shipping_country' => $customer->address->shipping_country,
                    'shipping_city' => $customer->address->shipping_city,
                    'shipping_state' => $customer->address->shipping_state,
                    'shipping_zip_code' => $customer->address->shipping_zip_code,
                    'billing_address' => $customer->address->shipping_address,
                    'billing_country' => $customer->address->shipping_country,
                    'billing_city' => $customer->address->shipping_city,
                    'billing_state' => $customer->address->shipping_state,
                    'billing_zip_code' => $customer->address->shipping_zip_code,
                ]);

                foreach ($products as $product) {
                    $color = $product->colors->random();
                    $quantity = fake()->numberBetween(1, 5);

                    $order->products()->create([
                        'product_id' => $product->id,
                        'product_color_id' => $color->id,
                        'quantity' => $quantity,
                        'price' => $color->price,
                    ]);

                    // update product stock
                    ProductColor::where('id', $color->id)
                        ->decrement('stock', $quantity);
                }

                // create order logs
                $orderStatus = fake()->randomElements(OrderStatus::cases(), fake()->numberBetween(2, 4));
                foreach ($orderStatus as $status) {
                    $order->logs()->create([
                        'status' => $status->value,
                        'description' => fake()->randomElement([fake()->sentence(), null]),
                        'created_at' => Carbon::parse($orderDate)->addDays(fake()->numberBetween(1, 5))
                    ]);
                }
            }

        }
    }
}
