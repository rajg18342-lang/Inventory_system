<?php

namespace Database\Factories;

use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Product>
 */
class ProductFactory extends Factory
{
    protected $model = Product::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->words(3, true),
            'unit' => fake()->randomElement(['kg', 'pcs', 'L', 'box']),
            'quantity' => '0',
            'low_stock_threshold' => null,
        ];
    }

    public function withStock(string $quantity): static
    {
        return $this->state(fn (array $attributes) => [
            'quantity' => $quantity,
        ]);
    }

    public function lowStockAlert(): static
    {
        return $this->state(fn (array $attributes) => [
            'quantity' => '4',
            'low_stock_threshold' => '10',
        ]);
    }
}
