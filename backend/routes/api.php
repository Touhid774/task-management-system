<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\TaskController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Route::get('/categories', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');
Route:: post('/register', [ AuthController::class, 'register']);
Route:: post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function(){

Route:: post('/logout', [AuthController::class, 'logout']);
Route::  get('/categories', [ CategoryController::class , 'getCategory']);
Route::  get('/tasks', [ TaskController::class , 'getTask']);
Route::  post('/tasks', [ TaskController::class , 'createTask']);
Route::  put('/tasks/{id}', [ TaskController::class , 'updateTask']);
Route::  delete('/tasks/{id}', [ TaskController::class , 'deleteTask']);
});
