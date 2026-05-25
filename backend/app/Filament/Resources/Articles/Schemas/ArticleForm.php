<?php

namespace App\Filament\Resources\Articles\Schemas;

use Filament\Forms\Components\DateTimePicker;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\RichEditor;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;

class ArticleForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('محتوى المقال')
                    ->schema([
                        TextInput::make('title')
                            ->label('العنوان')
                            ->required()
                            ->maxLength(255)
                            ->columnSpanFull(),

                        TextInput::make('slug')
                            ->label('Slug (يُولَّد تلقائياً)')
                            ->maxLength(255)
                            ->helperText('اتركه فارغاً ليُنشأ تلقائياً من العنوان')
                            ->columnSpanFull(),

                        FileUpload::make('cover_image')
                            ->label('صورة الغلاف')
                            ->image()
                            ->imageEditor()
                            ->directory('articles')
                            ->disk('public')
                            ->columnSpanFull(),

                        Textarea::make('excerpt')
                            ->label('ملخص قصير')
                            ->rows(3)
                            ->maxLength(500)
                            ->columnSpanFull(),

                        RichEditor::make('body')
                            ->label('نص المقال')
                            ->required()
                            ->columnSpanFull(),
                    ])
                    ->columns(2),

                Section::make('بيانات إضافية')
                    ->schema([
                        TextInput::make('author')->label('الكاتب')->maxLength(255),
                        TextInput::make('category')->label('التصنيف')->maxLength(255),
                        Toggle::make('is_published')->label('منشور')->default(false),
                        DateTimePicker::make('published_at')->label('تاريخ النشر')->native(false),
                    ])
                    ->columns(2),
            ]);
    }
}
