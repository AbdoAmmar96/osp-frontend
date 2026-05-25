<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Video extends Model
{
    /** @use HasFactory<\Database\Factories\VideoFactory> */
    use HasFactory;

    protected $fillable = [
        'title', 'slug', 'description', 'thumbnail',
        'video_url', 'video_file', 'duration', 'category',
        'is_published', 'published_at', 'views',
    ];

    protected $casts = [
        'is_published' => 'boolean',
        'published_at' => 'datetime',
        'views'        => 'integer',
    ];

    protected static function booted(): void
    {
        static::saving(function (Video $video) {
            if (empty($video->slug)) {
                $video->slug = Str::slug($video->title) ?: (string) Str::uuid();
            }
        });
    }

    public function scopePublished($query)
    {
        return $query->where('is_published', true);
    }
}
