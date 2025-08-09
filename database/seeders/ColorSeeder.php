<?php

namespace Database\Seeders;

use App\Models\Color;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ColorSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Color::create(['name' => 'Red', 'code' => '#FF0000', 'active' => true]);
        Color::create(['name' => 'Green', 'code' => '#00FF00', 'active' => true]);
        Color::create(['name' => 'Blue', 'code' => '#0000FF', 'active' => true]);
        Color::create(['name' => 'Black', 'code' => '#000000', 'active' => true]);
        Color::create(['name' => 'White', 'code' => '#FFFFFF', 'active' => true]);
    }
}
