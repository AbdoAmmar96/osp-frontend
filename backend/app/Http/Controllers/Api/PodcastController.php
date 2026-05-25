<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Podcast;

class PodcastController extends Controller
{
    public function index()
    {
        return Podcast::where('is_published', true)
            ->orderBy('display_order')
            ->orderByDesc('created_at')
            ->get();
    }
}
