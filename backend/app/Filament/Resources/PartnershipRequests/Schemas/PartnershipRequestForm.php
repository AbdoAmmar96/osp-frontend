<?php

namespace App\Filament\Resources\PartnershipRequests\Schemas;

use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;

class PartnershipRequestForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('full_name')->label('الاسم الكامل')->required(),
                TextInput::make('email')->label('البريد')->email()->required(),
                TextInput::make('phone')->label('الهاتف'),
                TextInput::make('whatsapp')->label('الواتساب'),
                TextInput::make('partnership_type')->label('نوع الشراكة'),
                Textarea::make('details')->label('التفاصيل')->rows(4)->columnSpanFull(),
                Select::make('status')->label('الحالة')->options([
                    'new' => 'جديد', 'reviewing' => 'قيد المراجعة',
                    'accepted' => 'مقبول', 'rejected' => 'مرفوض',
                ])->default('new'),
            ])
            ->columns(2);
    }
}
