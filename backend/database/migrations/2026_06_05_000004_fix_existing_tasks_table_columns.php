<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('tasks')) {
            return;
        }

        if (Schema::hasColumn('tasks', 'priority')) {
            DB::statement("ALTER TABLE tasks MODIFY priority VARCHAR(20) NULL DEFAULT 'medium'");
            DB::statement("
                UPDATE tasks
                SET priority = CASE priority
                    WHEN '0' THEN 'low'
                    WHEN '1' THEN 'medium'
                    WHEN '2' THEN 'high'
                    ELSE priority
                END
            ");
        }

        if (Schema::hasColumn('tasks', 'iscompeletd') && ! Schema::hasColumn('tasks', 'iscompleted')) {
            DB::statement('ALTER TABLE tasks CHANGE iscompeletd iscompleted TINYINT(1) NULL DEFAULT 0');
        }
    }

    public function down(): void
    {
        if (! Schema::hasTable('tasks')) {
            return;
        }

        if (Schema::hasColumn('tasks', 'priority')) {
            DB::statement('ALTER TABLE tasks MODIFY priority INT NULL DEFAULT 1');
        }

        if (Schema::hasColumn('tasks', 'iscompleted') && ! Schema::hasColumn('tasks', 'iscompeletd')) {
            DB::statement('ALTER TABLE tasks CHANGE iscompleted iscompeletd TINYINT(1) NULL DEFAULT 0');
        }
    }
};
