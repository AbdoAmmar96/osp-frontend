<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PartnershipRequest;
use Illuminate\Http\Request;

class PartnershipController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'full_name'        => 'required|string|max:255',
            'email'            => 'required|email|max:255',
            'phone'            => 'nullable|string|max:30',
            'whatsapp'         => 'nullable|string|max:30',
            'partnership_type' => 'nullable|string|max:255',
            'details'          => 'nullable|string|max:5000',
        ]);

        $req = PartnershipRequest::create([
            ...$data,
            'status' => 'new',
            'ip'     => $request->ip(),
        ]);

        return response()->json([
            'message' => 'شكراً، تم استلام طلب الشراكة. سنتواصل قريباً.',
            'id'      => $req->id,
        ], 201);
    }
}
