<?php

use App\Filament\StaticPages\Blocks\HeroBlock;
use App\Filament\StaticPages\Blocks\NewContentBlock;
use App\Filament\StaticPages\SubBlocks\PhotoTexteSubBlock;
use App\Filament\StaticPages\SubBlocks\TextePhotoSubBlock;
use App\Filament\StaticPages\SubBlocks\TexteTexteSubBlock;
use CharlesStOlive\FilamentStaticPages\Models\Page;
use CharlesStOlive\FilamentStaticPages\RichEditor\Plugins\OrderedListPlugin;
use CharlesStOlive\FilamentStaticPages\RichEditor\Plugins\PageLinkPlugin;

return [
    'table_name' => 'cms_pages',

    'model' => Page::class,

    'route' => [
        'enabled' => true,
        'prefix' => 'pages',
        'name' => 'page',
        'middleware' => ['web'],
    ],

    'front' => [
        'layout' => 'layouts.front',
        'view' => 'filament-static-pages::livewire.static-page',
    ],

    /*
    |--------------------------------------------------------------------------
    | Navigation front
    |--------------------------------------------------------------------------
    |
    | Ces vues sont celles de l'application finale.
    | Le plugin leur injectera :
    | - $headerPages
    | - $footerPages
    | - $siteLogo
    |
    */
    'navigation' => [
        'enabled' => true,

        'views' => [
            'layouts.front',
            'partials.header',
            'partials.footer',
        ],
    ],

    /*
    |--------------------------------------------------------------------------
    | Settings de l'application hôte
    |--------------------------------------------------------------------------
    |
    | Exemple dans l'app finale :
    | 'class' => \App\Settings\AdminSettings::class,
    |
    */
    'settings' => [
        'class' => \App\Settings\AdminSettings::class,
        'logo_key' => 'logo',
    ],

    'filament' => [
        'register_resource' => true,
        'navigation_group' => 'CMS',
        'navigation_label' => 'Pages',
        'navigation_icon' => 'heroicon-o-rectangle-stack',
    ],

    // Populated by: php artisan filament-static-pages:install
    'blocks' => [
        HeroBlock::class,
        NewContentBlock::class,
    ],

    // Populated by: php artisan filament-static-pages:install
    'sub_blocks' => [
        TextePhotoSubBlock::class,
        PhotoTexteSubBlock::class,
        TexteTexteSubBlock::class,
    ],

    'rich_editor' => [
        'plugins' => [
            PageLinkPlugin::class,
            OrderedListPlugin::class,
        ],
    ],
];
