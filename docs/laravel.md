# Laravel Guide

The `laravel/` directory is the Blade adapter for Sekar v1. It mirrors the
tokens, surface, and visual language of the React packages.

## Install (path repository / local package)

```bash
composer require sekar/laravel
php artisan vendor:publish --tag=sekar-assets
```

Published assets end up in `public/vendor/sekar/`:

```
tokens.css    design tokens (--k-* variables)
surface.css   base reset + typography + .k-panel* surfaces
sekar.css     Blade component styles
```

Include them in your layout, in this order:

```blade
<link rel="stylesheet" href="{{ asset('vendor/sekar/tokens.css') }}">
<link rel="stylesheet" href="{{ asset('vendor/sekar/surface.css') }}">
<link rel="stylesheet" href="{{ asset('vendor/sekar/sekar.css') }}">
```

Load **Fredoka** and **Plus Jakarta Sans** via Google Fonts or self-hosting;
`tokens.css` references them by family name.

## Layout

The package provides `resources/views/layouts/app.blade.php` with the CSS links
and `.k-app` wrapper. You can use it or wire the styles into your own layout:

```blade
<x-layouts.app>
    {{ $slot }}
</x-layouts.app>
```

## Blade components

Components use the `k` anonymous component prefix:

```blade
<x-k::button variant="primary" size="md">Simpan</x-k::button>
<x-k::badge variant="success" size="sm">Aktif</x-k::badge>

<x-k::card>
    <x-k::label for="email">Email</x-k::label>
    <x-k::input id="email" type="email" />

    <x-k::textarea placeholder="Catatan…" />

    <x-k::checkbox name="remember" label="Ingat saya" />
    <x-k::switch name="notify" label="Notifikasi" />

    <x-k::progress :value="70" show-value />

    <x-k::alert tone="warning" title="Perhatian">
        Lengkapi data terlebih dahulu.
    </x-k::alert>

    <x-k::separator />

    <x-k::metric-card label="Total Revenue" value="Rp 125.400.000" trend="+12.5%" />
</x-k::card>
```

Available: `button`, `badge`, `card`, `metric-card`, `input`, `textarea`,
`label`, `checkbox`, `switch`, `alert`, `progress`, `separator`.

See [`laravel/README.md`](../laravel/README.md) for the full props table.

## Keeping CSS in sync

`tokens.css` and `surface.css` inside `laravel/resources/css/` are generated.
After changing tokens or surface styles, run:

```bash
bun run tokens:build
bun run laravel:sync
```

`bun run build` runs both automatically.

## Current limitations (v1)

- Interactive overlays (dialog, dropdown, select, tabs, tooltip, toast) are
  React-only for now; Blade parity via Alpine may come later.
- DataTable, charts, and date/time pickers are React-only.
- Laravel mirrors the same tokens/visual language as `@sofronzz/sekar-ui` but is a
  separate Composer package; interactive React components are not ported.
