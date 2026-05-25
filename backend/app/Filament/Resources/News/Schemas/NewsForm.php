<?php

namespace App\Filament\Resources\News\Schemas;

use Filament\Forms\Components\DateTimePicker;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\RichEditor;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Schema;

class NewsForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('title')->label('العنوان')->required()->maxLength(255)->columnSpanFull(),
                TextInput::make('slug')->label('Slug')->columnSpanFull(),
                FileUpload::make('image')->label('الصورة')->image()->imageEditor()->directory('news')->disk('public')->columnSpanFull(),
                Select::make('category')
                    ->label('القسم')
                    ->options(['news' => 'الأخبار', 'events' => 'الفعاليات', 'press' => 'البيانات الصحفية'])
                    ->default('news')
                    ->required(),
                TextInput::make('tag')->label('التصنيف الفرعي')->maxLength(255),
                Textarea::make('summary')->label('الملخص')->rows(3)->columnSpanFull(),
                RichEditor::make('body')->label('النص الكامل')->columnSpanFull(),
                Toggle::make('is_featured')->label('مميز'),
                Toggle::make('is_published')->label('منشور')->default(true),
                DateTimePicker::make('published_at')->label('تاريخ النشر')->native(false)->columnSpanFull(),
            ])
            ->columns(2);
    }
}
