<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('tasks')) {
            Schema::create('tasks', function (Blueprint $table) {
                $table->id('task_id');
                $table->foreignId('cat_id')->constrained('categories', 'cat_id')->cascadeOnDelete();
                $table->foreignId('user_id')->constrained('users', 'user_id')->cascadeOnDelete();
                $table->string('title');
                $table->text('description')->nullable();
                $table->date('due_date')->nullable();
                $table->string('priority')->default('medium');
                $table->boolean('iscompleted')->default(false);
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('tasks');
    }
};
