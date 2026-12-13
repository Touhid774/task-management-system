<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Task;
use Illuminate\Database\Seeder;

class TaskSeeder extends Seeder
{
    public function run(): void
    {
        $work = Category::where('name', 'Work')->first();
        $personal = Category::where('name', 'Personal')->first();
        $urgent = Category::where('name', 'Urgent')->first();
        $education = Category::where('name', 'Education')->first();

        $tasks = [
            [
                'category_id' => $work->id,
                'title' => 'Update LinkedIn Profile',
                'description' => 'Improve headline, skills, projects, and professional summary.',
                'status' => 'in_progress',
                'due_date' => now()->addDays(3)->toDateString(),
            ],
            [
                'category_id' => $personal->id,
                'title' => 'Play cricket',
                'description' => 'Play cricket with friends.',
                'status' => 'pending',
                'due_date' => now()->addDays(2)->toDateString(),
            ],
            [
                'category_id' => $urgent->id,
                'title' => 'Pay Internet Bill',
                'description' => 'Pay the pending internet bill today.',
                'status' => 'completed',
                'due_date' => now()->toDateString(),
            ],
            [
                'category_id' => $education->id,
                'title' => 'Improve English Speaking',
                'description' => 'Practice speaking English for 20 minutes daily.',
                'status' => 'in_progress',
                'due_date' => now()->addDays(5)->toDateString(),
            ],
        ];

        foreach ($tasks as $task) {
            Task::firstOrCreate(
                ['title' => $task['title']],
                $task
            );
        }
    }
}
