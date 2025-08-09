<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\DesignRequest;
use App\Http\Resources\DesignResource;
use App\Models\Attachment;
use App\Models\Design;
use App\Models\DesignFeature;
use App\Traits\FileUpload;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class DesignController extends Controller
{
    use FileUpload;

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $designs = Design::with(['images', 'features'])->orderBy('name')->get();
        return Inertia::render('admin/designs/index', [
            'designs' => DesignResource::collection($designs),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('admin/designs/upsert');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(DesignRequest $request)
    {
        DB::transaction(function () use ($request) {
            // creating design
            $design = Design::create([
                'name' => $request->name,
                'active' => true
            ]);

            // creating design images
            if ($request->hasFile('images')) {
                foreach ($request->file('images') as $file) {
                    $design->images()->create($this->fileUpload($file, 'designs'));
                }
            }

            // creating design features
            $features = $request->get('features', []);
            foreach ($features as $feature) {
                $design->features()->create([
                    'name' => $feature['name'],
                    'type' => $feature['type'],
                    'left_label' => $feature['leftLabel'],
                    'right_label' => $feature['rightLabel'],
                    'value' => $feature['value'],
                    'boolean_value' => $feature['booleanValue'],
                ]);
            }
        });

        return to_route('admin.designs.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(Design $design)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Design $design)
    {
        $design->load(['images', 'features']);

        return Inertia::render('admin/designs/upsert', ['design' => new DesignResource($design)]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(DesignRequest $request, Design $design)
    {
        $design->load(['images', 'features']);
        DB::transaction(function () use ($request, $design) {
            $design->update([
                'name' => $request->name,
            ]);

            // delete old images that are deleted now
            $existingImagesUrls = $design->images->map(fn($item) => $item->file_path)->toArray();
            $currentImagesUrls = collect($request->oldImages)->map(fn($item) => str_replace(config("app.url"), "", $item))->toArray();
            $imagesToDelete = array_diff($existingImagesUrls, $currentImagesUrls);
            foreach ($imagesToDelete as $item) {
                $this->deleteFile($item);
                Attachment::where('file_path', $item)->delete();
            }

            // handle places feature images
            if ($request->hasFile('images')) {
                foreach ($request->file('images') as $item) {
                    $design->images()->create($this->fileUpload($item, 'designs'));
                }
            }

            // delete old features that are deleted now
            $existingFeaturesIds = $design->features()->pluck('id')->toArray();
            $currentFeaturesIds = collect($request->features)->map(fn($item) => $item['id'])->toArray();
            $featuresToDelete = array_diff($existingFeaturesIds, $currentFeaturesIds);
            foreach ($featuresToDelete as $item) {
                DesignFeature::where('id', $item)->delete();
            }

            // updating or creating design features
            $features = $request->get('features', []);
            foreach ($features as $feature) {
                $design->features()->updateOrCreate([
                    'id' => $feature['id']
                ], [
                    'name' => $feature['name'],
                    'type' => $feature['type'],
                    'left_label' => $feature['leftLabel'],
                    'right_label' => $feature['rightLabel'],
                    'value' => $feature['value'],
                    'boolean_value' => $feature['booleanValue'],
                ]);
            }
        });

        return to_route('admin.designs.index');
    }

    /**
     * Update the specified resource in storage.
     */
    public function status(Design $design)
    {
        $design->update(['active' => !$design->active]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Design $design)
    {
        try {
            $design->load(['images', 'features']);
            $images = $design->images->map(fn($item) => $item->file_path);
            foreach ($images as $item) {
                $this->deleteFile($item);
                Attachment::where('file_path', $item)->delete();
            }

            // delete old features
            $design->features()->delete();

            // delete design
            $design->delete();
        } catch (\Throwable $th) {
            return back()->with('error', $th->getMessage());
        }
    }
}
