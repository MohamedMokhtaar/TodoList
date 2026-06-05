<?php

namespace App\Http\Requests\Category;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class CategoryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $categoryId = $this->route('category')?->cat_id ?? $this->route('category');

        return [
            'cat_name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('categories', 'cat_name')->ignore($categoryId, 'cat_id'),
            ],
        ];
    }
}
