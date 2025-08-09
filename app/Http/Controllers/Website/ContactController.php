<?php

namespace App\Http\Controllers\Website;

use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Http\Requests\ContactRequest;
use App\Models\ContactQuery;
use App\Models\User;
use App\Notifications\ContactQueryNotification;
use App\Traits\FileUpload;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class ContactController extends Controller
{
    use FileUpload;

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('website/contact');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(ContactRequest $request)
    {
        DB::transaction(function () use ($request) {
            $contactQuery = ContactQuery::create([
                'name' => $request->name,
                'email' => $request->email,
                'subject' => $request->subject,
                'message' => $request->message,
            ]);

            // creating contact files
            if ($request->hasFile('files')) {
                foreach ($request->file('files') as $file) {
                    $contactQuery->files()->create($this->fileUpload($file, 'contact-query'));
                }
            }

            // sending notifications to admin
            foreach (User::where('role_id', UserRole::ADMIN->value)->get() as $admin) {
                $admin->notify(new ContactQueryNotification($contactQuery));
            }
        });

        return to_route('contact.index');
    }
}
