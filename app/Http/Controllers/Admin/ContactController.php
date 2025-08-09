<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\ContactQueryResource;
use App\Models\ContactQuery;
use App\Traits\FileUpload;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ContactController extends Controller
{
    use FileUpload;

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $queries = ContactQuery::with('files')->latest()->get();

        return Inertia::render('admin/queries/index', [
            'queries' => ContactQueryResource::collection($queries),
        ]);
    }


    /**
     * Display the specified resource.
     */
    public function show(ContactQuery $contact)
    {
        $contact->load(['files']);

        if ($contact->read_at === null) {
            $contact->update(['read_at' => now()]);
        }

        return Inertia::render('admin/queries/show', [
            'query' => new ContactQueryResource($contact),
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(ContactQuery $contact)
    {
        $contact->load(['files']);

        // delete all files from database and server
        foreach ($contact->files as $file) {
            $this->deleteFile($file->file_path);
            $file->delete();
        }

        $contact->delete();
    }
}
