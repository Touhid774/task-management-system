<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreTaskRequest;
use App\Http\Requests\UpdateTaskRequest;
use App\Models\Task;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use PhpParser\Node\Expr\FuncCall;

use function Laravel\Prompts\task;

class TaskController extends Controller
{

    public function getTask( Request  $request): JsonResponse
    {
    $query = Task::with('category')->where('user_id', $request->user()->id);
    if($request->filled('status')){
        $query->where('status', $request->status);
    }
    if($request->filled('category_id')){
        $query->where('category_id', $request->category_id);
    }
    $tasks = $query->latest()->get();
    return response()->json([
    'success' => true,
    'data' => $tasks
    ],200);
    }

    //create task
    public function createTask(StoreTaskRequest  $request): JsonResponse
    {
      $data = $request->validated();

      $data['user_id'] = $request->user()->id;

      $task = Task::create($data);

      return response()->json([
            'success'=> true,
            'message' => 'Task created successfully',
            'data' => $task
        ], 201);
    }

    //update task
    public function updateTask(UpdateTaskRequest $request , int $id):JsonResponse
    {
    $task = $request->user()->tasks()->findOrFail($id);
    $task ->update($request->validated());

    return response()->json([
        'success'=>true,
        'message' => 'Task Updated successfully',
        'data' => $task->load('category')
    ],200);
    }

    //delete task
    public function deleteTask(Request $request, int $id):JsonResponse
    {
        $task = $request->user()->tasks()->findOrFail($id);

        $task-> delete();

        return response()->json([
        'success'=>true,
        'message' => 'Task deleted successfully',
        ],200);
    }
}
