<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Article;
use Illuminate\Http\Request;

class ArticleController extends Controller
{
    public function index(Request $request)
    {
        $perPage = min((int) $request->query('per_page', 12), 50);

        return Article::published()
            ->select(['id', 'title', 'slug', 'cover_image', 'excerpt', 'author', 'category', 'published_at', 'views'])
            ->orderByDesc('published_at')
            ->paginate($perPage);
    }

    public function show(string $slug)
    {
        $article = Article::published()->where('slug', $slug)->firstOrFail();
        $article->increment('views');

        return $article;
    }
}
