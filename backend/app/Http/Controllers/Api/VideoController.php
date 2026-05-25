<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Video;
use Illuminate\Http\Request;

class VideoController extends Controller
{
    public function index(Request $request)
    {
        $perPage = min((int) $request->query('per_page', 12), 50);

        return Video::published()
            ->orderByDesc('published_at')
            ->paginate($perPage);
    }

    public function show(string $slug)
    {
        $video = Video::published()->where('slug', $slug)->firstOrFail();
        $video->increment('views');

        return $video;
    }
}
