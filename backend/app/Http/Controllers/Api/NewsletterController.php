<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\NewsletterSubscriber;
use Illuminate\Http\Request;

class NewsletterController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'subscription_type' => 'nullable|in:all,news,events,podcasts',
            'email'             => 'nullable|email|max:255',
            'whatsapp'          => 'nullable|string|max:30',
        ]);

        if (empty($data['email']) && empty($data['whatsapp'])) {
            return response()->json([
                'message' => 'يجب توفير البريد الإلكتروني أو رقم الواتساب',
            ], 422);
        }

        $subscriber = NewsletterSubscriber::create([
            'subscription_type' => $data['subscription_type'] ?? 'all',
            'email'             => $data['email'] ?? null,
            'whatsapp'          => $data['whatsapp'] ?? null,
            'ip'                => $request->ip(),
        ]);

        return response()->json([
            'message' => 'تم الاشتراك بنجاح، شكراً لك!',
            'id'      => $subscriber->id,
        ], 201);
    }
}
