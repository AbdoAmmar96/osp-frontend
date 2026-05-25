<?php

namespace App\Filament\Resources\Videos\Schemas;

use Filament\Forms\Components\DateTimePicker;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;

class VideoForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('بيانات الفيديو')
                    ->schema([
                        TextInput::make('title')
                            ->label('العنوان')
                            ->required()
                            ->maxLength(255)
                            ->columnSpanFull(),

                        TextInput::make('slug')
                            ->label('Slug')
                            ->helperText('يُولَّد تلقائياً عند الترك فارغاً')
                            ->columnSpanFull(),

                        Textarea::make('description')
                            ->label('الوصف')
                            ->rows(4)
                            ->columnSpanFull(),

                        FileUpload::make('thumbnail')
                            ->label('الصورة المصغّرة')
                            ->image()
                            ->imageEditor()
                            ->directory('videos/thumbnails')
                            ->disk('public')
                            ->columnSpanFull(),
                    ])
                    ->columns(2),

                Section::make('مصدر الفيديو')
                    ->description('استخدم رابط YouTube/Vimeo أو ارفع الملف مباشرة')
                    ->schema([
                        TextInput::make('video_url')
                            ->label('رابط الفيديو (YouTube / Vimeo)')
                            ->url()
                            ->placeholder('https://www.youtube.com/watch?v=...'),

                        FileUpload::make('video_file')
                            ->label('أو ارفع ملف فيديو')
                            ->acceptedFileTypes(['video/mp4', 'video/webm', 'video/ogg'])
                            ->directory('videos/files')
                            ->disk('public')
                            ->maxSize(102400),  // 100 MB

                        TextInput::make('duration')
                            ->label('المدة')
                            ->placeholder('05:30'),
                        TextInput::make('category')
                            ->label('التصنيف')
                            ->maxLength(255),
                    ])
                    ->columns(2),

                Section::make('النشر')
                    ->schema([
                        Toggle::make('is_published')->label('منشور')->default(false),
                        DateTimePicker::make('published_at')->label('تاريخ النشر')->native(false),
                    ])
                    ->columns(2),
            ]);
    }
}
