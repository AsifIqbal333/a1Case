<?php

namespace App\Http\Controllers\Website;

use App\Http\Controllers\Controller;
use App\Http\Resources\BrandModelResource;
use App\Http\Resources\BrandResource;
use App\Models\Brand;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BrandController extends Controller
{
    public function index()
    {
        $brands = Brand::with('image')->whereActive(true)->get();

        return Inertia::render('website/brands/index', [
            'brands' => BrandResource::collection($brands)
        ]);
    }

    public function show(string $brand)
    {
        $brand = Brand::with(['models'])->whereActive(true)->where('slug', $brand)->first();
        abort_if(!$brand, 404);

        return Inertia::render('website/brands/show', [
            'brand' => new BrandResource($brand)
        ]);
    }
}
