<?php

namespace Database\Seeders;

use App\Models\Brand;
use App\Models\Color;
use App\Models\Design;
use App\Models\Product;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $brand = Brand::with(['models'])->first();
        $designs = Design::get();

        foreach ($brand->models as $model) {
            foreach ($designs as $design) {


                $product = Product::create([
                    'brand_id' => $brand->id,
                    'model_id' => $model->id,
                    'design_id' => $design->id,
                    'active' => true,
                    'description' => $this->fakeHtml()
                ]);

                $colors = Color::inRandomOrder()->take(fake()->numberBetween(1, 3))->get();
                foreach ($colors as $color) {
                    $product->colors()->create([
                        'color_id' => $color->id,
                        'sku' => fake()->unique()->bothify('SKU-###??'),
                        'stock' => fake()->numberBetween(1, 100),
                        'price' => fake()->randomFloat(2, 100, 1000),
                        'active' => true,
                    ]);
                }

            }
        }

    }

    private function fakeHtml(): string
    {
        $faker = fake();
        $html = "<h2>{$faker->sentence()}</h2>";
        $html .= "<p>{$faker->paragraph()}</p>";
        $html .= "<ul>";
        foreach (range(1, 3) as $i) {
            $html .= "<li>{$faker->sentence()}</li>";
        }
        $html .= "</ul>";
        $html = "<h2>{$faker->sentence()}</h2>";
        $html .= "<p>{$faker->paragraph()}</p>";
        $html .= "<ul>";
        foreach (range(1, 3) as $i) {
            $html .= "<li>{$faker->sentence()}</li>";
        }
        $html .= "</ul>";
        return $html;
    }
}
