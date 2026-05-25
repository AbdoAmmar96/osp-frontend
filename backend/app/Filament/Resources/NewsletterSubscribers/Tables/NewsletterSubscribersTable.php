<?php

namespace App\Filament\Resources\NewsletterSubscribers\Tables;

use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;

class NewsletterSubscribersTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('email')->label('البريد')->searchable()->copyable(),
                TextColumn::make('whatsapp')->label('الواتساب')->searchable()->copyable(),
                TextColumn::make('subscription_type')->label('نوع الاشتراك')->badge(),
                IconColumn::make('is_confirmed')->label('مؤكَّد')->boolean(),
                TextColumn::make('ip')->label('IP')->toggleable(isToggledHiddenByDefault: true),
                TextColumn::make('created_at')->label('تاريخ الاشتراك')->dateTime()->sortable(),
            ])
            ->filters([
                SelectFilter::make('subscription_type')->label('النوع')->options([
                    'all' => 'الكل', 'news' => 'الأخبار',
                    'events' => 'الفعاليات', 'podcasts' => 'البودكاست',
                ]),
            ])
            ->defaultSort('created_at', 'desc')
            ->recordActions([DeleteAction::make()])
            ->toolbarActions([BulkActionGroup::make([DeleteBulkAction::make()])]);
    }
}
