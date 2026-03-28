<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StoreProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'low_stock_threshold' => $this->input('low_stock_threshold') === '' || $this->input('low_stock_threshold') === null
                ? null
                : $this->input('low_stock_threshold'),
            'initial_quantity' => $this->input('initial_quantity') === '' || $this->input('initial_quantity') === null
                ? null
                : $this->input('initial_quantity'),
        ]);
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'unit' => ['required', 'string', 'max:32'],
            'initial_quantity' => ['nullable', 'numeric', 'min:0'],
            'low_stock_threshold' => ['nullable', 'numeric', 'min:0'],
        ];
    }
}
