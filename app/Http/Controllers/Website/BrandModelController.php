<?php

namespace App\Http\Controllers\Website;

use App\Http\Controllers\Controller;
use App\Http\Resources\BrandModelResource;
use App\Http\Resources\BrandResource;
use App\Http\Resources\DesignResource;
use App\Http\Resources\ProductResource;
use App\Models\Brand;
use App\Models\BrandModel;
use App\Models\Design;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BrandModelController extends Controller
{
    public function index(string $brand, string $model)
    {
        $brand = Brand::whereSlug($brand)->whereActive(true)->first();
        abort_if(!$brand, 404);
        $model = BrandModel::whereSlug($model)->first();
        abort_if(!$model, 404);

        $products = Product::query()
            ->with(['design.features', 'design.images', 'colors.color'])
            ->whereActive(true)
            ->where('brand_id', $brand->id)
            ->where('model_id', $model->id)
            ->get();

        $designIDs = $products->pluck('design_id')->toArray();
        $designs = Design::whereIn('id', $designIDs)->get();

        return Inertia::render('website/products/index', [
            'brand' => new BrandResource($brand),
            'model' => new BrandModelResource($model),
            'products' => ProductResource::collection($products),
            'designs' => DesignResource::collection($designs),
        ]);
    }

    public function show(string $model, string $design)
    {
        $model = BrandModel::with(relations: ['brand'])->whereSlug($model)->first();
        abort_if(!$model, 404);
        $design = Design::with(['images'])->whereSlug($design)->whereActive(true)->first();
        abort_if(!$design, 404);

        $product = Product::query()
            ->with(['colors.color'])
            ->where('brand_id', $model->brand_id)
            ->where('model_id', $model->id)
            ->where('design_id', $design->id)
            ->whereActive(true)
            ->first();

        return Inertia::render('website/products/show', [
            'model' => new BrandModelResource($model),
            'product' => new ProductResource($product),
            'design' => new DesignResource($design),
        ]);
    }
}
