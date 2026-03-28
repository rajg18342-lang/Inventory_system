<?php

use App\Models\InventoryTransaction;
use App\Models\Product;
use App\Models\User;

test('guests are redirected to login for inventory routes', function () {
    $this->get(route('products.index'))->assertRedirect(route('login'));
    $this->get(route('products.create'))->assertRedirect(route('login'));
    $this->get(route('stock.index'))->assertRedirect(route('login'));
    $this->get(route('reports.sales'))->assertRedirect(route('login'));
});

test('authenticated users can view products stock and sales report', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $this->get(route('products.index'))->assertOk();
    $this->get(route('products.create'))->assertOk();
    $this->get(route('stock.index'))->assertOk();
    $this->get(route('reports.sales'))->assertOk();
});

test('user can create a product with initial stock', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $this->post(route('products.store'), [
        'name' => 'Demo product',
        'unit' => 'kg',
        'initial_quantity' => '12.5',
        'low_stock_threshold' => '3',
    ])->assertRedirect(route('products.index'));

    $product = Product::query()->where('name', 'Demo product')->first();
    expect($product)->not->toBeNull();
    expect((float) $product->quantity)->toBe(12.5);
    expect($product->unit)->toBe('kg');

    expect(
        InventoryTransaction::query()
            ->where('product_id', $product->id)
            ->where('type', InventoryTransaction::TYPE_IN)
            ->count(),
    )->toBe(1);
});

test('user can record stock in and stock out', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $product = Product::factory()->create([
        'name' => 'Widget',
        'unit' => 'pcs',
        'quantity' => '100',
    ]);

    $this->post(route('stock.store'), [
        'product_id' => $product->id,
        'type' => 'in',
        'quantity' => '10',
        'notes' => 'Receiving',
    ])->assertRedirect(route('stock.index'));

    $product->refresh();
    expect((float) $product->quantity)->toBe(110.0);

    $this->post(route('stock.store'), [
        'product_id' => $product->id,
        'type' => 'out',
        'quantity' => '5',
        'unit_price' => '25.00',
        'notes' => 'Sale',
    ])->assertRedirect(route('stock.index'));

    $product->refresh();
    expect((float) $product->quantity)->toBe(105.0);

    $sale = InventoryTransaction::query()
        ->where('product_id', $product->id)
        ->where('type', InventoryTransaction::TYPE_OUT)
        ->first();

    expect($sale)->not->toBeNull();
    expect((string) $sale->unit_price)->toBe('25.00');
});

test('stock out fails when quantity exceeds available stock', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $product = Product::factory()->create([
        'quantity' => '2',
    ]);

    $this->post(route('stock.store'), [
        'product_id' => $product->id,
        'type' => 'out',
        'quantity' => '50',
        'unit_price' => '1',
    ])->assertSessionHasErrors('quantity');
});

test('user can update product details', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $product = Product::factory()->create(['name' => 'Old']);

    $this->patch(route('products.update', $product), [
        'name' => 'New name',
        'unit' => 'box',
        'low_stock_threshold' => '5',
    ])->assertRedirect(route('products.index'));

    $product->refresh();
    expect($product->name)->toBe('New name');
    expect($product->unit)->toBe('box');
});

test('user can delete product without movements', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $product = Product::factory()->create();

    $this->delete(route('products.destroy', $product))
        ->assertRedirect(route('products.index'));

    expect(Product::query()->find($product->id))->toBeNull();
});

test('user cannot delete product with stock movements', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $product = Product::factory()->create(['quantity' => '10']);
    InventoryTransaction::query()->create([
        'product_id' => $product->id,
        'type' => InventoryTransaction::TYPE_IN,
        'quantity' => '10',
        'unit_price' => null,
        'notes' => null,
    ]);

    $this->delete(route('products.destroy', $product))
        ->assertRedirect(route('products.index'))
        ->assertSessionHas('error');

    expect(Product::query()->find($product->id))->not->toBeNull();
});
