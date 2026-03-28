<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreProductRequest;
use App\Http\Requests\UpdateProductRequest;
use App\Models\Product;
use App\Services\InventoryService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function __construct(
        protected InventoryService $inventory,
    ) {}

    public function index(): Response
    {
        $products = Product::query()
            ->orderBy('name')
            ->paginate(15)
            ->through(fn (Product $p) => [
                'id' => $p->id,
                'name' => $p->name,
                'quantity' => (string) $p->quantity,
                'unit' => $p->unit,
                'low_stock_threshold' => $p->low_stock_threshold !== null ? (string) $p->low_stock_threshold : null,
                'is_low_stock' => $p->isLowStock(),
            ]);

        return Inertia::render('products/index', [
            'products' => $products,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('products/create');
    }

    public function store(StoreProductRequest $request): RedirectResponse
    {
        $product = Product::query()->create([
            'name' => $request->validated('name'),
            'unit' => $request->validated('unit'),
            'quantity' => '0',
            'low_stock_threshold' => $request->validated('low_stock_threshold'),
        ]);

        $initial = $request->validated('initial_quantity');
        if ($initial !== null && (float) $initial > 0) {
            $this->inventory->recordIn(
                $product,
                (string) $initial,
                __('Initial stock'),
            );
        }

        return redirect()->route('products.index')
            ->with('success', __('Product created.'));
    }

    public function edit(Product $product): Response
    {
        return Inertia::render('products/edit', [
            'product' => [
                'id' => $product->id,
                'name' => $product->name,
                'quantity' => (string) $product->quantity,
                'unit' => $product->unit,
                'low_stock_threshold' => $product->low_stock_threshold !== null ? (string) $product->low_stock_threshold : null,
                'is_low_stock' => $product->isLowStock(),
            ],
        ]);
    }

    public function update(UpdateProductRequest $request, Product $product): RedirectResponse
    {
        $product->update($request->validated());

        return redirect()->route('products.index')
            ->with('success', __('Product updated.'));
    }

    public function destroy(Product $product): RedirectResponse
    {
        if ($product->transactions()->exists()) {
            return redirect()->route('products.index')
                ->with('error', __('Cannot delete a product that has stock movements. Remove or archive it instead.'));
        }

        $product->delete();

        return redirect()->route('products.index')
            ->with('success', __('Product deleted.'));
    }
}
