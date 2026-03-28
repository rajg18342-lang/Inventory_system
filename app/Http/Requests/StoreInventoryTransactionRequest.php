<?php

namespace App\Http\Requests;

use App\Models\InventoryTransaction;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreInventoryTransactionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'product_id' => ['required', 'exists:products,id'],
            'type' => ['required', Rule::in([InventoryTransaction::TYPE_IN, InventoryTransaction::TYPE_OUT])],
            'quantity' => ['required', 'numeric', 'min:0.001'],
            'unit_price' => [
                Rule::requiredIf(fn () => $this->input('type') === InventoryTransaction::TYPE_OUT),
                'nullable',
                'numeric',
                'min:0',
            ],
            'notes' => ['nullable', 'string', 'max:1000'],
        ];
    }
}
