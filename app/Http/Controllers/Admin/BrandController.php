<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\BrandRequest;
use App\Http\Resources\BrandResource;
use App\Models\Brand;
use App\Traits\FileUpload;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class BrandController extends Controller
{
    use FileUpload;

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $brands = Brand::with(['image', 'models'])->orderBy('name')->get();

        return Inertia::render('admin/brands/index', [
            'brands' => BrandResource::collection($brands),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('admin/brands/upsert');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(BrandRequest $request)
    {
        DB::transaction(function () use ($request) {
            // creating brand
            $brand = Brand::create([
                'name' => $request->name,
                'active' => true
            ]);

            // creating brand models
            foreach ($request->models as $model) {
                $brand->models()->create(['name' => $model['name'], 'active' => $model['active']]);
            }

            // creating brand image
            $brand->image()->create($this->fileUpload($request->file('image'), 'brands'));

        });

        return to_route('admin.brands.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(Brand $brand)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Brand $brand)
    {
        $brand->load(['image', 'models']);

        return Inertia::render('admin/brands/upsert', ['brand' => new BrandResource($brand)]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(BrandRequest $request, Brand $brand)
    {

        $brand->load(['image']);
        DB::transaction(function () use ($request, $brand) {
            // update name
            $brand->update(['name' => $request->name]);

            // delete models from database that are delated by admin
            $existingModelIds = $brand->models()->pluck('id')->toArray();
            $currentModelIds = collect($request->models)->map(fn($color) => $color['id'])->filter()->toArray();
            $modelsToDelete = array_diff($existingModelIds, $currentModelIds);
            foreach ($modelsToDelete as $id) {
                $brand->models()->where('id', $id)->delete();
            }

            // creating new brand models
            foreach ($request->models as $model) {
                $brand->models()->updateOrCreate(['id' => $model['id']], ['name' => $model['name'], 'active' => $model['active']]);
            }

            // Handle file upload for update
            if ($request->hasFile('image')) {
                if ($brand->image) {
                    $this->deleteFile($brand->image_url);
                }
                $brand->image()->delete();
                $brand->image()->create($this->fileUpload($request->file('image'), 'brands'));
            }
        });

        return to_route('admin.brands.index');
    }

    /**
     * Update the specified resource in storage.
     */
    public function status(Brand $brand)
    {
        $brand->update(['active' => !$brand->active]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Brand $brand)
    {
        $brand->load(['image']);
        DB::transaction(function () use ($brand) {
            // delete brand image
            $brand->image()->delete();

            // delete brand models
            $brand->models()->delete();

            // delete brand
            $brand->delete();

            // delete image from storage
            $this->deleteFile($brand->image_url);
        });
    }
}
