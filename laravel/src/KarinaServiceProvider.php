<?php

declare(strict_types=1);

namespace Karina\Laravel;

use Illuminate\Support\Facades\Blade;
use Illuminate\Support\ServiceProvider;

/**
 * Service provider paket Karina untuk Laravel.
 *
 * Mendaftarkan view + Blade anonymous components (prefix "k") dan menyediakan
 * aset CSS Karina untuk dipublikasikan ke aplikasi consumer.
 */
final class KarinaServiceProvider extends ServiceProvider
{
    /**
     * Bootstrap paket: daftarkan namespace view, komponen, dan publish aset.
     */
    public function boot(): void
    {
        $this->loadViewsFrom(__DIR__.'/../resources/views', 'karina');

        // Anonymous components diakses sebagai <x-k::button> dst.
        Blade::anonymousComponentPath(__DIR__.'/../resources/views/components', 'k');

        $this->publishes([
            __DIR__.'/../resources/css' => public_path('vendor/karina'),
        ], 'karina-assets');
    }
}
