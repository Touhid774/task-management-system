<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateTaskRequest extends FormRequest
{
     public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => ['sometimes', 'required', 'string', 'max:255'],
            'description' => ['sometimes', 'nullable', 'string'],
            'category_id' => [
                'sometimes',
                'required',
                'exists:categories,id'
            ],
            'status' => [
                'sometimes',
                'required',
                Rule::in([
                    'pending',
                    'in_progress',
                    'completed'
                ])
            ],
            'due_date' => ['sometimes', 'nullable', 'date'],
        ];
    }
}
