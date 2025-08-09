<?php

use App\Http\Controllers\OrderController;
use App\Http\Controllers\ReferralController;
use App\Http\Controllers\StripeController;
use App\Http\Controllers\Website\BrandController;
use App\Http\Controllers\Website\BrandModelController;
use App\Http\Controllers\Website\CartController;
use App\Http\Controllers\Website\CheckoutController;
use App\Http\Controllers\Website\ContactController;
use App\Http\Controllers\Website\CouponController;
use App\Http\Controllers\Website\OrderSummaryController;
use App\Http\Controllers\Website\WebsiteController;
use App\Http\Controllers\DashboardController;
use App\Http\Middleware\IsAdmin;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', [WebsiteController::class, 'homepage'])->name('homepage');

// brand routes
Route::get('select-brand', [BrandController::class, 'index'])->name('brands.index');
Route::get('product/{model}-{design}-phone-case', [BrandModelController::class, 'show'])->where([
    'model' => '[A-Za-z0-9\-]+',
    'design' => '[A-Za-z0-9\-]+',
])->name('models.show');
Route::get('{brand}-phone-case/{model}', [BrandModelController::class, 'index'])->where([
    'brand' => '[A-Za-z0-9\-]+',
    'model' => '[A-Za-z0-9\-]+',
])->name('models.index');
Route::get('{brand}-phone-case', [BrandController::class, 'show'])->where('brand', '[A-Za-z0-9\-]+')->name('brands.show');

Route::resource('cart', CartController::class)->except(['create', 'show', 'edit']);
Route::resource('checkout', CheckoutController::class)->only(['index', 'store']);
// apply coupon
Route::post('apply-coupon', CouponController::class)->name('coupon.apply');
Route::get('order/{order}/summary', OrderSummaryController::class)->name('order-summary');

// stripe payment intent
Route::post('/payment/intent', [StripeController::class, 'createPaymentIntent'])->name('payment.intent');

// contact us
Route::get('contact-us', [ContactController::class, 'index'])->name('contact.index');
Route::post('contact-us', [ContactController::class, 'store'])->name('contact.store');


Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', DashboardController::class)->name('dashboard');

    // Update order status
    Route::patch('/{order}/status', [OrderController::class, 'updateStatus'])->name('orders.update-status');
    // View order invoice
    Route::get('/{order}/invoice', [OrderController::class, 'invoice'])->name('orders.invoice');
    // Export orders (optional)
    Route::get('/export/csv', [OrderController::class, 'exportCsv'])->name('orders.export.csv');
    Route::resource('orders', OrderController::class);

    // referrals routes
    Route::prefix('referrals')->name('referrals.')->group(function (): void {
        Route::get('/', [ReferralController::class, 'index'])->name('index');
        Route::get('/rewards', [ReferralController::class, 'rewards'])->name('rewards');
        Route::get('/referrals', [ReferralController::class, 'referrals'])->name('referrals');
    });

    Route::middleware([IsAdmin::class])->prefix('admin')->name('admin.')->group(function () {
        require __DIR__ . '/admin.php';
    });
});

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
