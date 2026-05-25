<?php

namespace App\Filament\Resources\Podcasts\Schemas;

use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Schema;

class PodcastForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('title')->label('العنوان')->required()->columnSpanFull(),
                TextInput::make('subtitle')->label('العنوان الفرعي')->columnSpanFull(),
                FileUpload::make('image')->label('الصورة')->image()->directory('podcasts')->disk('public')->columnSpanFull(),
                TextInput::make('audio_url')->label('رابط الصوت')->url(),
                TextInput::make('duration')->label('المدة')->placeholder('05:30'),
                TextInput::make('display_order')->label('ترتيب العرض')->numeric()->default(0),
                Toggle::make('is_published')->label('منشور')->default(true),
            ])
            ->columns(2);
    }
}
