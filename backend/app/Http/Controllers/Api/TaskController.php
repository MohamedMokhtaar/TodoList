<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Task\StoreTaskRequest;
use App\Http\Requests\Task\UpdateTaskRequest;
use App\Models\Task;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TaskController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $tasks = $request->user()
            ->tasks()
            ->with('category')
            ->latest('task_id')
            ->get();

        return $this->success('Tasks retrieved successfully.', $tasks);
    }

    public function store(StoreTaskRequest $request): JsonResponse
    {
        $task = $request->user()->tasks()->create($request->validated());

        return $this->success('Task created successfully.', $task->load('category'), 201);
    }

    public function show(Request $request, Task $task): JsonResponse
    {
        $this->authorizeTask($request, $task);

        return $this->success('Task retrieved successfully.', $task->load('category'));
    }

    public function update(UpdateTaskRequest $request, Task $task): JsonResponse
    {
        $this->authorizeTask($request, $task);

        $task->update($request->validated());

        return $this->success('Task updated successfully.', $task->load('category'));
    }

    public function destroy(Request $request, Task $task): JsonResponse
    {
        $this->authorizeTask($request, $task);

        $task->delete();

        return $this->success('Task deleted successfully.');
    }

    public function markComplete(Request $request, Task $task): JsonResponse
    {
        $this->authorizeTask($request, $task);

        $task->update(['iscompleted' => true]);

        return $this->success('Task marked as complete.', $task->load('category'));
    }

    private function authorizeTask(Request $request, Task $task): void
    {
        abort_if($task->user_id !== $request->user()->user_id, 403, 'You do not have access to this task.');
    }

    private function success(string $message, mixed $data = null, int $status = 200): JsonResponse
    {
        return response()->json([
            'success' => true,
            'message' => $message,
            'data' => $data ?? (object) [],
        ], $status);
    }
}
