<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreInventoryTransactionRequest;
use App\Models\InventoryTransaction;
use App\Models\Product;
use App\Services\InventoryService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class InventoryTransactionController extends Controller
{
    public function __construct(
        protected InventoryService $inventory,
    ) {}

    public function index(): Response
    {
        $transactions = InventoryTransaction::query()
            ->with('product:id,name,unit')
            ->orderByDesc('created_at')
            ->paginate(20)
            ->through(fn (InventoryTransaction $t) => [
                'id' => $t->id,
                'type' => $t->type,
                'quantity' => (string) $t->quantity,
                'unit_price' => $t->unit_price !== null ? (string) $t->unit_price : null,
                'line_total' => $t->type === InventoryTransaction::TYPE_OUT && $t->unit_price !== null
                    ? bcmul((string) $t->quantity, (string) $t->unit_price, 2)
                    : null,
                'notes' => $t->notes,
                'created_at' => $t->created_at?->toIso8601String(),
                'product' => [
                    'id' => $t->product->id,
                    'name' => $t->product->name,
                    'unit' => $t->product->unit,
                ],
            ]);

        $products = Product::query()
            ->orderBy('name')
            ->get(['id', 'name', 'quantity', 'unit'])
            ->map(fn (Product $p) => [
                'id' => $p->id,
                'name' => $p->name,
                'quantity' => (string) $p->quantity,
                'unit' => $p->unit,
            ]);

        return Inertia::render('stock/index', [
            'transactions' => $transactions,
            'products' => $products,
        ]);
    }

    public function store(StoreInventoryTransactionRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $product = Product::query()->findOrFail($data['product_id']);

        if ($data['type'] === InventoryTransaction::TYPE_IN) {
            $this->inventory->recordIn(
                $product,
                (string) $data['quantity'],
                $data['notes'] ?? null,
                isset($data['unit_price']) ? (string) $data['unit_price'] : null,
            );
        } else {
            $this->inventory->recordOut(
                $product,
                (string) $data['quantity'],
                isset($data['unit_price']) ? (string) $data['unit_price'] : null,
                $data['notes'] ?? null,
            );
        }

        return redirect()->route('stock.index')
            ->with('success', __('Stock movement recorded.'));
    }
}
