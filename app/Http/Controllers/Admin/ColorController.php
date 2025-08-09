<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\ColorRequest;
use App\Http\Resources\ColorResource;
use App\Models\Color;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class ColorController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $colors = Color::orderBy('name')->get();
        return Inertia::render('admin/colors/index', [
            'colors' => ColorResource::collection($colors),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('admin/colors/upsert');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(ColorRequest $request)
    {
        DB::transaction(function () use ($request) {
            // creating color
            Color::create([
                'name' => $request->name,
                'code' => $request->code,
                'active' => true
            ]);
        });

        return to_route('admin.colors.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(Color $color)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Color $color)
    {
        return Inertia::render('admin/colors/upsert', [
            'color' => new ColorResource($color),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(ColorRequest $request, Color $color)
    {
        DB::transaction(function () use ($request, $color) {
            // updating color
            $color->update([
                'name' => $request->name,
                'code' => $request->code,
            ]);
        });

        return to_route('admin.colors.index');
    }

    /**
     * Update the specified resource in storage.
     */
    public function status(Color $color)
    {
        $color->update(['active' => !$color->active]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Color $color)
    {
        $color->delete();
    }
}
