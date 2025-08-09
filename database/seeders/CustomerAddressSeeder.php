<?php

namespace Database\Seeders;

use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CustomerAddressSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $customers = User::where('role_id', UserRole::CUSTOMER->value)->get();

        foreach ($customers as $customer) {
            $customer->address()->create([
                'shipping_address' => fake()->address(),
                'shipping_city' => fake()->city(),
                'shipping_state' => fake()->word(),
                'shipping_zip_code' => fake()->postcode(),
                'shipping_country' => fake()->country(),
                // 'billing_address' => fake()->address(),
                // 'billing_city' => fake()->city(),
                // 'billing_state' => fake()->word(),
                // 'billing_zip_code' => fake()->postcode(),
                // 'billing_country' => fake()->country(),
            ]);
        }

    }
}
