<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'name'    => 'required|string|max:255',
            'email'   => 'required|email|max:255',
            'subject' => 'nullable|string|max:255',
            'message' => 'required|string|max:5000',
        ]);

        $msg = ContactMessage::create([
            ...$data,
            'ip' => $request->ip(),
        ]);

        return response()->json([
            'message' => 'تم استلام رسالتك. شكراً للتواصل معنا.',
            'id'      => $msg->id,
        ], 201);
    }
}
