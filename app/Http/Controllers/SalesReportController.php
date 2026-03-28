<?php

namespace App\Http\Controllers;

use App\Models\InventoryTransaction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class SalesReportController extends Controller
{
    public function sales(Request $request): Response
    {
        $from = $request->date('from') ?? now()->startOfMonth();
        $to = $request->date('to') ?? now()->endOfDay();

        if ($from->greaterThan($to)) {
            [$from, $to] = [$to->copy()->startOfDay(), $from->copy()->endOfDay()];
        }

        $outQuery = InventoryTransaction::query()
            ->where('type', InventoryTransaction::TYPE_OUT)
            ->whereBetween('created_at', [$from->copy()->startOfDay(), $to->copy()->endOfDay()]);

        $totals = (clone $outQuery)
            ->selectRaw('COALESCE(SUM(quantity * COALESCE(unit_price, 0)), 0) as revenue, COALESCE(SUM(quantity), 0) as units')
            ->first();

        $byProduct = InventoryTransaction::query()
            ->where('type', InventoryTransaction::TYPE_OUT)
            ->whereBetween('inventory_transactions.created_at', [$from->copy()->startOfDay(), $to->copy()->endOfDay()])
            ->join('products', 'products.id', '=', 'inventory_transactions.product_id')
            ->groupBy('products.id', 'products.name', 'products.unit')
            ->orderByDesc(DB::raw('SUM(inventory_transactions.quantity * COALESCE(inventory_transactions.unit_price, 0))'))
            ->selectRaw('
                products.id as product_id,
                products.name as product_name,
                products.unit,
                SUM(inventory_transactions.quantity) as units_sold,
                SUM(inventory_transactions.quantity * COALESCE(inventory_transactions.unit_price, 0)) as revenue
            ')
            ->get()
            ->map(fn ($row) => [
                'product_id' => (int) $row->product_id,
                'product_name' => $row->product_name,
                'unit' => $row->unit,
                'units_sold' => (string) $row->units_sold,
                'revenue' => number_format((float) $row->revenue, 2, '.', ''),
            ]);

        $daily = InventoryTransaction::query()
            ->where('type', InventoryTransaction::TYPE_OUT)
            ->whereBetween('created_at', [$from->copy()->startOfDay(), $to->copy()->endOfDay()])
            ->selectRaw('DATE(created_at) as day')
            ->selectRaw('SUM(quantity * COALESCE(unit_price, 0)) as revenue')
            ->groupBy('day')
            ->orderBy('day')
            ->get()
            ->map(fn ($row) => [
                'day' => $row->day,
                'revenue' => number_format((float) $row->revenue, 2, '.', ''),
            ]);

        return Inertia::render('reports/sales', [
            'filters' => [
                'from' => $from->toDateString(),
                'to' => $to->toDateString(),
            ],
            'summary' => [
                'total_revenue' => number_format((float) ($totals->revenue ?? 0), 2, '.', ''),
                'total_units_sold' => (string) ($totals->units ?? '0'),
            ],
            'by_product' => $byProduct,
            'daily' => $daily,
        ]);
    }
}
