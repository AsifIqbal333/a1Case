<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\ProductRequest;
use App\Http\Resources\BrandResource;
use App\Http\Resources\ColorResource;
use App\Http\Resources\DesignResource;
use App\Http\Resources\ProductResource;
use App\Models\Brand;
use App\Models\Color;
use App\Models\Design;
use App\Models\Product;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $products = Product::with(['brand', 'model', 'design', 'colors.color'])->latest()->get();

        return Inertia::render('admin/products/index', [
            'products' => ProductResource::collection($products),
            'designs' => []
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        // Fetching brands, designs, and colors with necessary relationships
        $brands = Brand::with(['image', 'models'])->orderBy('name')->get();
        $designs = Design::orderBy('name')->get();
        $colors = Color::orderBy('name')->get();

        return Inertia::render('admin/products/upsert', [
            'brands' => BrandResource::collection($brands),
            'designs' => DesignResource::collection($designs),
            'colors' => ColorResource::collection($colors),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(ProductRequest $request)
    {
        DB::transaction(function () use ($request) {
            $product = Product::create([
                'brand_id' => $request->brandId,
                'model_id' => $request->modelId,
                'design_id' => $request->designId,
                'description' => $request->description,
            ]);

            $colors = $request->get('colors', []);
            foreach ($colors as $color) {
                $product->colors()->create([
                    'color_id' => $color['colorId'],
                    'sku' => $color['sku'],
                    'stock' => $color['stock'],
                    'price' => $color['price'],
                    'active' => $color['active'],
                ]);
            }
        });

        return to_route('admin.products.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(Product $product)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Product $product)
    {
        $product->load(['brand', 'model', 'design', 'colors']);

        // Fetching brands, designs, and colors with necessary relationships
        $brands = Brand::with(['image', 'models'])->orderBy('name')->get();
        $designs = Design::orderBy('name')->get();
        $colors = Color::orderBy('name')->get();

        return Inertia::render('admin/products/upsert', [
            'product' => new ProductResource($product),
            'brands' => BrandResource::collection($brands),
            'designs' => DesignResource::collection($designs),
            'colors' => ColorResource::collection($colors),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(ProductRequest $request, Product $product)
    {
        DB::transaction(function () use ($request, $product) {
            $product->update([
                'brand_id' => $request->brandId,
                'model_id' => $request->modelId,
                'design_id' => $request->designId,
                'description' => $request->description,
            ]);

            $existingColorsids = $product->colors()->pluck('id')->toArray();
            $colors = $request->get('colors', []);
            $currentColorsIds = collect($colors)->map(fn($color) => $color['id'])->filter()->toArray();
            $colorsToDelete = array_diff($existingColorsids, $currentColorsIds);
            foreach ($colorsToDelete as $id) {
                $product->colors()->where('id', $id)->delete();
            }

            // Update existing colors or create new ones
            foreach ($colors as $color) {
                $product->colors()->updateOrCreate(['id' => $color['id']], [
                    'color_id' => $color['colorId'],
                    'sku' => $color['sku'],
                    'stock' => $color['stock'],
                    'price' => $color['price'],
                    'active' => $color['active'],
                ]);
            }
        });

        return to_route('admin.products.index');
    }

    /**
     * Update the specified resource in storage.
     */
    public function status(Product $product)
    {
        $product->update(['active' => !$product->active]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product)
    {
        $product->delete();
    }
}
