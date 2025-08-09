<?php

namespace App\Http\Controllers\Website;

use App\Http\Controllers\Controller;
use App\Http\Resources\BrandResource;
use App\Http\Resources\DesignResource;
use App\Models\Brand;
use App\Models\Design;
use App\Models\Setting;
use Inertia\Inertia;

class WebsiteController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function homepage()
    {
        $brands = Brand::with('image')->whereActive(true)->get();
        $designs = Design::query()
            ->with(['features', 'images'])
            ->whereActive(true)
            ->orderBy('name')
            ->get();
        $setting = Setting::with(['attachments'])->where('key', 'technology-videos')->first();
        $technologyVideos = [];
        if ($setting) {
            $technologyVideos = $setting->attachments->map(fn($item) => [
                'alt' => $item->filename,
                'type' => $item->file_type,
                'url' => asset($item->file_path),
            ]);
        }

        return Inertia::render('website/homepage', [
            'brands' => BrandResource::collection($brands),
            'designs' => DesignResource::collection($designs),
            'technologyVideos' => $technologyVideos
        ]);
    }

    public function whatIsIncluded()
    {
        return Inertia::render('website/what-is-included');
    }

    public function contactUs()
    {
        return Inertia::render('website/contact-us');
    }
}
