<?php

namespace App\Filament\Resources\News\Tables;

use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Filters\TernaryFilter;
use Filament\Tables\Table;

class NewsTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                ImageColumn::make('image')->label('الصورة')->disk('public'),
                TextColumn::make('title')->label('العنوان')->searchable()->limit(60),
                TextColumn::make('category')->label('القسم')->badge(),
                TextColumn::make('tag')->label('التصنيف'),
                IconColumn::make('is_featured')->label('مميز')->boolean(),
                IconColumn::make('is_published')->label('منشور')->boolean(),
                TextColumn::make('published_at')->label('تاريخ النشر')->dateTime()->sortable(),
            ])
            ->filters([
                SelectFilter::make('category')->label('القسم')->options([
                    'news' => 'الأخبار', 'events' => 'الفعاليات', 'press' => 'البيانات الصحفية',
                ]),
                TernaryFilter::make('is_published')->label('منشور'),
                TernaryFilter::make('is_featured')->label('مميز'),
            ])
            ->defaultSort('created_at', 'desc')
            ->recordActions([EditAction::make(), DeleteAction::make()])
            ->toolbarActions([BulkActionGroup::make([DeleteBulkAction::make()])]);
    }
}
