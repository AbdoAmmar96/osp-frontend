<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('newsletter_subscribers', function (Blueprint $table) {
            $table->id();
            $table->string('subscription_type')->default('all'); // all | news | events | podcasts
            $table->string('email')->nullable();
            $table->string('whatsapp')->nullable();
            $table->ipAddress('ip')->nullable();
            $table->boolean('is_confirmed')->default(false);
            $table->timestamps();

            $table->index(['subscription_type']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('newsletter_subscribers');
    }
};
