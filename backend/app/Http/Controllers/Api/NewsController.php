<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\News;
use Illuminate\Http\Request;

class NewsController extends Controller
{
    public function index(Request $request)
    {
        $query = News::where('is_published', true);

        if ($category = $request->query('category')) {
            $query->where('category', $category);
        }

        return $query->orderByDesc('published_at')
            ->paginate(min((int) $request->query('per_page', 12), 50));
    }

    public function show(string $slug)
    {
        return News::where('slug', $slug)->where('is_published', true)->firstOrFail();
    }
}
