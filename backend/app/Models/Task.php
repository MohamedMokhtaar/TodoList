<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Task extends Model
{
    use HasFactory;

    protected $primaryKey = 'task_id';

    public $timestamps = false;

    protected $fillable = [
        'cat_id',
        'user_id',
        'title',
        'description',
        'due_date',
        'priority',
        'iscompleted',
    ];

    protected function casts(): array
    {
        return [
            'due_date' => 'date:Y-m-d',
            'iscompleted' => 'boolean',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id', 'user_id');
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class, 'cat_id', 'cat_id');
    }
}
