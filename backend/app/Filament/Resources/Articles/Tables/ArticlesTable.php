<?php

namespace App\Filament\Resources\Articles\Tables;

use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\TernaryFilter;
use Filament\Tables\Table;

class ArticlesTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                ImageColumn::make('cover_image')
                    ->label('الصورة')
                    ->disk('public')
                    ->circular(),
                TextColumn::make('title')
                    ->label('العنوان')
                    ->searchable()
                    ->limit(60),
                TextColumn::make('category')
                    ->label('التصنيف')
                    ->badge()
                    ->searchable(),
                TextColumn::make('author')->label('الكاتب')->toggleable(),
                IconColumn::make('is_published')->label('منشور')->boolean(),
                TextColumn::make('published_at')->label('تاريخ النشر')->dateTime()->sortable(),
                TextColumn::make('views')->label('مشاهدات')->sortable(),
                TextColumn::make('created_at')->label('أُنشئ')->since()->toggleable(isToggledHiddenByDefault: true),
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
