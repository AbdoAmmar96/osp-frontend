<?php

namespace App\Filament\Resources\NewsletterSubscribers\Schemas;

use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Schema;

class NewsletterSubscriberForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('email')
                    ->label('البريد الإلكتروني')
                    ->email()
                    ->maxLength(255),

                TextInput::make('whatsapp')
                    ->label('رقم الواتساب')
                    ->tel()
                    ->maxLength(30),

                Select::make('subscription_type')
                    ->label('نوع الاشتراك')
                    ->options([
                        'all'      => 'الكل',
                        'news'     => 'الأخبار',
                        'events'   => 'الفعاليات',
                        'podcasts' => 'البودكاست',
                    ])
                    ->default('all')
                    ->required(),

                Toggle::make('is_confirmed')
                    ->label('مؤكَّد')
                    ->helperText('فعّل هذا الخيار بعد التأكد من المشترك'),

                TextInput::make('ip')
                    ->label('عنوان IP')
                    ->disabled()
                    ->dehydrated(false),
            ])
            ->columns(2);
    }
}
