<?php

namespace App\Filament\Resources\Videos\Tables;

use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\TernaryFilter;
use Filament\Tables\Table;

class VideosTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                ImageColumn::make('thumbnail')->label('الصورة')->disk('public'),
                TextColumn::make('title')->label('العنوان')->searchable()->limit(50),
                TextColumn::make('category')->label('التصنيف')->badge(),
                TextColumn::make('duration')->label('المدة'),
                IconColumn::make('is_published')->label('منشور')->boolean(),
                TextColumn::make('published_at')->label('تاريخ النشر')->dateTime()->sortable(),
                TextColumn::make('views')->label('مشاهدات')->sortable(),
            ])
            ->filters([
                TernaryFilter::make('is_published')->label('منشور'),
            ])
            ->defaultSort('created_at', 'desc')
            ->recordActions([
                EditAction::make(),
                DeleteAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ]);
    }
}
