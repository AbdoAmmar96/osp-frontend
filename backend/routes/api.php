<?php

use App\Http\Controllers\Api\ArticleController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\NewsController;
use App\Http\Controllers\Api\NewsletterController;
use App\Http\Controllers\Api\PartnerController;
use App\Http\Controllers\Api\PartnershipController;
use App\Http\Controllers\Api\PodcastController;
use App\Http\Controllers\Api\VideoController;
use Illuminate\Support\Facades\Route;

/*
| Public API for the OSP React frontend.
| All routes are read-only except submissions (newsletter, partnership, contact).
*/

Route::prefix('v1')->group(function () {

    // Articles
    Route::get('articles', [ArticleController::class, 'index']);
    Route::get('articles/{slug}', [ArticleController::class, 'show']);

    // Videos
    Route::get('videos', [VideoController::class, 'index']);
    Route::get('videos/{slug}', [VideoController::class, 'show']);

    // News (with category filter ?category=news|events|press)
    Route::get('news', [NewsController::class, 'index']);
    Route::get('news/{slug}', [NewsController::class, 'show']);

    // Podcasts
    Route::get('podcasts', [PodcastController::class, 'index']);

    // Partners (logos)
    Route::get('partners', [PartnerController::class, 'index']);

    // Form submissions
    Route::post('newsletter/subscribe',    [NewsletterController::class, 'store']);
    Route::post('partnership/requests',    [PartnershipController::class, 'store']);
    Route::post('contact',                 [ContactController::class, 'store']);
});
