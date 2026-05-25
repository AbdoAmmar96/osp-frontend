<?php

namespace App\Filament\Resources\ContactMessages\Schemas;

use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Schema;

class ContactMessageForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')->label('الاسم')->required(),
                TextInput::make('email')->label('البريد')->email()->required(),
                TextInput::make('subject')->label('الموضوع'),
                Textarea::make('message')->label('الرسالة')->required()->rows(5)->columnSpanFull(),
                Toggle::make('is_read')->label('مقروء'),
            ])
            ->columns(2);
    }
}
