<?php

namespace App\Filament\Resources\PartnershipRequests\Tables;

use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;

class PartnershipRequestsTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('full_name')->label('الاسم')->searchable(),
                TextColumn::make('email')->label('البريد')->searchable()->copyable(),
                TextColumn::make('phone')->label('الهاتف')->copyable(),
                TextColumn::make('whatsapp')->label('الواتساب')->copyable(),
                TextColumn::make('partnership_type')->label('نوع الشراكة')->badge(),
                TextColumn::make('status')->label('الحالة')->badge()->color(fn (string $state): string => match ($state) {
                    'new' => 'gray',
                    'reviewing' => 'warning',
                    'accepted' => 'success',
                    'rejected' => 'danger',
                    default => 'gray',
                }),
                TextColumn::make('created_at')->label('التاريخ')->dateTime()->sortable(),
            ])
            ->filters([
                SelectFilter::make('status')->label('الحالة')->options([
                    'new' => 'جديد', 'reviewing' => 'قيد المراجعة',
                    'accepted' => 'مقبول', 'rejected' => 'مرفوض',
                ]),
            ])
            ->defaultSort('created_at', 'desc')
            ->recordActions([EditAction::make(), DeleteAction::make()])
            ->toolbarActions([BulkActionGroup::make([DeleteBulkAction::make()])]);
    }
}
