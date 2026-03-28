<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class UpdateProductRequest extends FormRequest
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
            'low_stock_threshold' => ['nullable', 'numeric', 'min:0'],
        ];
    }
}
