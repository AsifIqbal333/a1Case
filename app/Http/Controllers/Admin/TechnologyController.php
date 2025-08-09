<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\TechnologyRequest;
use App\Models\Setting;
use App\Traits\FileUpload;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TechnologyController extends Controller
{
    use FileUpload;

    private string $settingKey = 'technology-videos';
    private Setting $setting;

    public function __construct()
    {
        $this->setting = Setting::with(['attachments'])->firstOrCreate(['key' => $this->settingKey]);
    }


    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('admin/technology/upsert', [
            'videos' => $this->setting->attachments->map(fn($item) => asset($item->file_path))->toArray(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function upsert(TechnologyRequest $request)
    {
        // delete old videos that are deleted now
        $existingVideosUrls = $this->setting->attachments->map(fn($item) => $item->file_path)->toArray();
        $currentVideosUrls = collect($request->oldVideos)->map(fn($item) => str_replace(config("app.url"), "", $item))->toArray();
        $videosToDelete = array_diff($existingVideosUrls, $currentVideosUrls);
        foreach ($videosToDelete as $item) {
            $this->deleteFile($item);
            $this->setting->attachments()->where('file_path', $item)->delete();
        }

        // upload new videos
        if ($request->hasFile('videos')) {
            foreach ($request->file('videos') as $item) {
                $this->setting->attachments()->create($this->fileUpload($item, 'technology-videos'));
            }
        }
    }

}
