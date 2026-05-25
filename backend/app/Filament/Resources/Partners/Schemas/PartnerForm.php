<?php

namespace App\Filament\Resources\Partners\Schemas;

use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Schema;

class PartnerForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')->label('اسم الشريك')->required()->columnSpanFull(),
                FileUpload::make('logo')->label('الشعار')->image()->directory('partners')->disk('public')->required()->columnSpanFull(),
                TextInput::make('website')->label('الموقع الإلكتروني')->url(),
                TextInput::make('display_order')->label('ترتيب العرض')->numeric()->default(0),
                Toggle::make('is_active')->label('نشط')->default(true),
            ])
            ->columns(2);
    }
}
