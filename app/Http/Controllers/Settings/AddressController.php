<?php

namespace App\Http\Controllers\Settings;

use App\Http\Controllers\Controller;
use App\Http\Requests\Settings\AddressRequest;
use App\Models\UserAddress;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AddressController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function edit()
    {
        return Inertia::render('settings/address', [
            'userAddress' => UserAddress::where('user_id', auth()->user()->id)->first()
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function update(AddressRequest $request)
    {
        UserAddress::updateorCreate(['user_id' => auth()->id()], $request->validated());

        return to_route('address.edit');
    }
}
