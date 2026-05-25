<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PartnershipRequest extends Model
{
    protected $fillable = [
        'full_name', 'email', 'phone', 'whatsapp',
        'partnership_type', 'details', 'status', 'ip',
    ];
}
