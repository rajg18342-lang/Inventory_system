<?php

namespace App\Services;

use App\Models\InventoryTransaction;
use App\Models\Product;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class InventoryService
{
    public function recordIn(Product $product, string $quantity, ?string $notes = null, ?string $unitPrice = null): InventoryTransaction
    {
        return DB::transaction(function () use ($product, $quantity, $notes, $unitPrice) {
            $transaction = $product->transactions()->create([
                'type' => InventoryTransaction::TYPE_IN,
                'quantity' => $quantity,
                'unit_price' => $unitPrice,
                'notes' => $notes,
            ]);

            $product->increment('quantity', $quantity);

            return $transaction->fresh();
        });
    }

    public function recordOut(Product $product, string $quantity, ?string $unitPrice, ?string $notes = null): InventoryTransaction
    {
        return DB::transaction(function () use ($product, $quantity, $unitPrice, $notes) {
            $product->refresh();

            if (bccomp((string) $product->quantity, $quantity, 3) === -1) {
                throw ValidationException::withMessages([
                    'quantity' => __('Not enough stock. Available: :qty :unit', [
                        'qty' => $product->quantity,
                        'unit' => $product->unit,
                    ]),
                ]);
            }

            $transaction = $product->transactions()->create([
                'type' => InventoryTransaction::TYPE_OUT,
                'quantity' => $quantity,
                'unit_price' => $unitPrice,
                'notes' => $notes,
            ]);

            $product->decrement('quantity', $quantity);

            return $transaction->fresh();
        });
    }
}
