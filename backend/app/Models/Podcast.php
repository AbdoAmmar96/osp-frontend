<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Podcast extends Model
{
    /** @use HasFactory<\Database\Factories\PodcastFactory> */
    use HasFactory;

    protected $fillable = [
        'title', 'subtitle', 'image', 'audio_url',
        'duration', 'is_published', 'display_order',
    ];

    protected $casts = [
        'is_published'  => 'boolean',
        'display_order' => 'integer',
    ];
}
