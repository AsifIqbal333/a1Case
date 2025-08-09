<?php

namespace Database\Seeders;

use App\Enums\FileType;
use App\Models\Brand;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class BrandSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $brand = Brand::create([
            'name' => 'Apple',
            'active' => true,
        ]);

        $brand->image()->create([
            'filename' => 'apple-logo.png',
            'original_name' => 'apple-logo.png',
            'file_path' => 'assets/apple-logo.png',
            'file_type' => FileType::IMAGE->value,
            'mime_type' => 'image/png',
            'file_size' => 1024,
        ]);

        $brand->models()->createMany([
            ['name' => 'iPhone 16 Pro Max'],
            ['name' => 'iPhone 16 Pro'],
            ['name' => 'iPhone 16 Plus'],
            ['name' => 'iPhone 16 e'],
            ['name' => 'iPhone 16'],
        ]);
    }
}
