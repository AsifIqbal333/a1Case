<?php

use App\Http\Controllers\Admin\BrandController;
use App\Http\Controllers\Admin\ColorController;
use App\Http\Controllers\Admin\ContactController;
use App\Http\Controllers\Admin\CouponController;
use App\Http\Controllers\Admin\CustomerController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\DesignController;
use App\Http\Controllers\Admin\OrderController;
use App\Http\Controllers\Admin\ProductController;
use App\Http\Controllers\Admin\SettingController;
use App\Http\Controllers\Admin\TechnologyController;
use Illuminate\Support\Facades\Route;

Route::get('dashboard', DashboardController::class)->name('dashboard');

Route::post('brands/{brand}/status', [BrandController::class, 'status'])->name('brands.status');
Route::post('brands/{brand}/update', [BrandController::class, 'update'])->name('brands.update');
Route::resource('brands', BrandController::class)->except(['show', 'update']);

// design resource
Route::post('designs/{design}/status', [DesignController::class, 'status'])->name('designs.status');
Route::post('designs/{design}/update', [DesignController::class, 'update'])->name('designs.update');
Route::resource('designs', DesignController::class)->except('show', 'update');

// color resource
Route::post('colors/{color}/status', [ColorController::class, 'status'])->name('colors.status');
Route::resource('colors', ColorController::class)->except('show');

// product resource
Route::post('products/{product}/status', [ProductController::class, 'status'])->name('products.status');
Route::resource('products', ProductController::class)->except('show');

// technology videos routes
Route::get('technologies', [TechnologyController::class, 'index'])->name('technologies.index');
Route::post('technologies', [TechnologyController::class, 'upsert'])->name('technologies.upsert');

// Order management routes
Route::prefix('orders')->name('orders.')->group(function () {
    // List all orders
    Route::get('/', [OrderController::class, 'index'])->name('index');

    // Show specific order details
    Route::get('/{order}', [OrderController::class, 'show'])->name('show');

    // Update order status
    Route::patch('/{order}/status', [OrderController::class, 'updateStatus'])->name('update-status');

    // View order invoice
    Route::get('/{order}/invoice', [OrderController::class, 'invoice'])->name('invoice');

    // Export orders (optional)
    Route::get('/export/csv', [OrderController::class, 'exportCsv'])->name('export.csv');
    Route::get('/export/pdf', [OrderController::class, 'exportPdf'])->name('export.pdf');
});

// customers routes
Route::post('customers/{customer}/status', [CustomerController::class, 'status'])->name('customers.status');
Route::resource('customers', CustomerController::class)->only(['index', 'show', 'destroy']);

// settings routes
Route::resource('settings', SettingController::class)->only(['index', 'store']);

// coupon resource
Route::post('coupons/{coupon}/status', [CouponController::class, 'status'])->name('coupons.status');
Route::resource('coupons', CouponController::class)->except('show');

// contact us
Route::get('contact-queries', [ContactController::class, 'index'])->name('contact.index');
Route::get('contact-queries/{contact}', [ContactController::class, 'show'])->name('contact.show');
Route::delete('contact-queries/{contact}', [ContactController::class, 'destroy'])->name('contact.destroy');


