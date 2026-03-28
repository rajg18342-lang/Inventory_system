<?php

namespace App\Http\Controllers;

use App\Models\InventoryTransaction;
use App\Models\Product;
use Carbon\Carbon;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function dashboard(): Response
    {
        $totalProducts = Product::query()->count();

        $lowStockQuery = Product::query()
            ->whereNotNull('low_stock_threshold')
            ->whereColumn('quantity', '<=', 'low_stock_threshold');

        $lowStockCount = (clone $lowStockQuery)->count();

        $lowStockProducts = (clone $lowStockQuery)
            ->orderBy('name')
            ->limit(10)
            ->get()
            ->map(fn (Product $p) => [
                'id' => $p->id,
                'name' => $p->name,
                'quantity' => (string) $p->quantity,
                'unit' => $p->unit,
                'low_stock_threshold' => (string) $p->low_stock_threshold,
            ]);

        $todayStart = Carbon::today();
        $todayEnd = Carbon::today()->endOfDay();

        $todaySales = InventoryTransaction::query()
            ->where('type', InventoryTransaction::TYPE_OUT)
            ->whereBetween('created_at', [$todayStart, $todayEnd])
            ->selectRaw('COALESCE(SUM(quantity * COALESCE(unit_price, 0)), 0) as revenue')
            ->value('revenue');

        $monthStart = now()->startOfMonth();
        $monthEnd = now()->endOfMonth();

        $monthSales = InventoryTransaction::query()
            ->where('type', InventoryTransaction::TYPE_OUT)
            ->whereBetween('created_at', [$monthStart, $monthEnd])
            ->selectRaw('COALESCE(SUM(quantity * COALESCE(unit_price, 0)), 0) as revenue')
            ->value('revenue');

        $recentOut = InventoryTransaction::query()
            ->with('product:id,name,unit')
            ->where('type', InventoryTransaction::TYPE_OUT)
            ->orderByDesc('created_at')
            ->limit(8)
            ->get()
            ->map(fn (InventoryTransaction $t) => [
                'id' => $t->id,
                'quantity' => (string) $t->quantity,
                'unit_price' => $t->unit_price !== null ? (string) $t->unit_price : null,
                'revenue' => $t->unit_price !== null
                    ? bcmul((string) $t->quantity, (string) $t->unit_price, 2)
                    : null,
                'created_at' => $t->created_at?->toIso8601String(),
                'product_name' => $t->product->name,
                'unit' => $t->product->unit,
            ]);

        return Inertia::render('dashboard', [
            'stats' => [
                'total_products' => $totalProducts,
                'low_stock_count' => $lowStockCount,
                'today_sales_total' => number_format((float) $todaySales, 2, '.', ''),
                'month_sales_total' => number_format((float) $monthSales, 2, '.', ''),
            ],
            'low_stock_products' => $lowStockProducts,
            'recent_sales' => $recentOut,
        ]);
    }
}
