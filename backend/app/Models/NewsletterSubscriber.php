<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class NewsletterSubscriber extends Model
{
    protected $fillable = [
        'subscription_type', 'email', 'whatsapp', 'ip', 'is_confirmed',
    ];

    protected $casts = [
        'is_confirmed' => 'boolean',
    ];
}
