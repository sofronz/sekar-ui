<?php

declare(strict_types=1);

namespace Sekar\Laravel;

use Illuminate\Support\Facades\Blade;
use Illuminate\Support\ServiceProvider;

/**
 * Service provider paket Sekar untuk Laravel.
 *
 * Mendaftarkan view + Blade anonymous components (prefix "k") dan menyediakan
 * aset CSS Sekar untuk dipublikasikan ke aplikasi consumer.
 */
final class SekarServiceProvider extends ServiceProvider
{
    /**
     * Bootstrap paket: daftarkan namespace view, komponen, dan publish aset.
     */
    public function boot(): void
    {
        $this->loadViewsFrom(__DIR__.'/../resources/views', 'sekar');

        // Anonymous components diakses sebagai <x-k::button> dst.
        Blade::anonymousComponentPath(__DIR__.'/../resources/views/components', 'k');

        $this->publishes([
            __DIR__.'/../resources/css' => public_path('vendor/sekar'),
        ], 'sekar-assets');
    }
}
