<?php

namespace App\Filament\Resources\Partners\Tables;

use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;

class PartnersTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                ImageColumn::make('logo')->label('الشعار')->disk('public'),
                TextColumn::make('name')->label('الاسم')->searchable(),
                TextColumn::make('website')->label('الموقع')->limit(40),
                TextColumn::make('display_order')->label('الترتيب')->sortable(),
                IconColumn::make('is_active')->label('نشط')->boolean(),
            ])
            ->defaultSort('display_order')
            ->recordActions([EditAction::make(), DeleteAction::make()])
            ->toolbarActions([BulkActionGroup::make([DeleteBulkAction::make()])]);
    }
}
