<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\InventoryTransactionController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\SalesReportController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    $user = auth()->user();

    if ($user !== null && $user->hasVerifiedEmail()) {
        return redirect()->route('dashboard');
    }

    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'dashboard'])->name('dashboard');

    Route::resource('products', ProductController::class)->except(['show']);

    Route::get('stock', [InventoryTransactionController::class, 'index'])->name('stock.index');
    Route::post('stock', [InventoryTransactionController::class, 'store'])->name('stock.store');

    Route::get('reports/sales', [SalesReportController::class, 'sales'])->name('reports.sales');
});

require __DIR__.'/settings.php';
