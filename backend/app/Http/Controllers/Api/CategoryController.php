<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function getCategory(): JsonResponse
    {
        $categories = Category::withCount('tasks')->get();

        return response()->json([
            'success'=> true,
            'data' => $categories,
        ], 200);
    }
}
