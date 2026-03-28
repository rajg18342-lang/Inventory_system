<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Services\InventoryService;
use Illuminate\Database\Seeder;

class InventorySeeder extends Seeder
{
    public function run(): void
    {
        $inventory = app(InventoryService::class);

        $rice = Product::query()->create([
            'name' => 'Basmati rice',
            'unit' => 'kg',
            'quantity' => '0',
            'low_stock_threshold' => '10',
        ]);
        $inventory->recordIn($rice, '50', 'Opening delivery', null);
        $inventory->recordOut($rice, '12', '85.50', 'Retail sale');

        $oil = Product::query()->create([
            'name' => 'Sunflower oil',
            'unit' => 'L',
            'quantity' => '0',
            'low_stock_threshold' => '5',
        ]);
        $inventory->recordIn($oil, '24', null, null);
        $inventory->recordOut($oil, '3', '210.00', null);

        $lowDemo = Product::query()->create([
            'name' => 'Toor dal (low stock demo)',
            'unit' => 'kg',
            'quantity' => '0',
            'low_stock_threshold' => '15',
        ]);
        $inventory->recordIn($lowDemo, '8', 'Demo: below threshold', null);
    }
}
