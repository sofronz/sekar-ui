# Sekar for Laravel (Blade)

Blade adapter for the **Sekar v1** design system. It ships the same design
tokens, panel surfaces, and cream + ink visual language as the React packages,
with a set of anonymous Blade components (`<x-k::…>`).

> Status: v1. Covers static/primitives (buttons, badges, forms, alerts,
> progress, cards). Interactive overlay components (dialog, dropdown, tabs)
> are React-only for now and listed in the roadmap.

## Installation

Add the package to your Laravel application:

```bash
composer require sekar/laravel
```

Publish the CSS assets:

```bash
php artisan vendor:publish --tag=sekar-assets
```

This publishes into `public/vendor/sekar/`:

- `tokens.css` — design tokens (`--k-*` variables)
- `surface.css` — base reset, typography, panel surfaces, effects
- `sekar.css` — Blade component styles

Include them in your layout (order matters):

```blade
<link rel="stylesheet" href="{{ asset('vendor/sekar/tokens.css') }}">
<link rel="stylesheet" href="{{ asset('vendor/sekar/surface.css') }}">
<link rel="stylesheet" href="{{ asset('vendor/sekar/sekar.css') }}">
```

Load the **Fredoka** (display) and **Plus Jakarta Sans** (body) fonts in your
app (Google Fonts or self-hosted). The provided layout
`resources/views/layouts/app.blade.php` shows the asset links.

## Usage

```blade
<x-layouts.app>
    <x-k::card>
        <x-k::label for="email">Email</x-k::label>
        <x-k::input id="email" type="email" placeholder="nama@perusahaan.com" />

        <x-k::separator />

        <x-k::checkbox name="remember" label="Ingat saya" />
        <x-k::switch name="notify" label="Notifikasi email" />

        <x-k::progress :value="70" show-value />

        <x-k::alert tone="success" title="Tersimpan">
            Perubahan sudah disimpan.
        </x-k::alert>

        <x-k::button variant="primary">Simpan</x-k::button>
        <x-k::button variant="outline">Batal</x-k::button>
    </x-k::card>
</x-layouts.app>
```

Components are registered under the `k` anonymous component prefix
(`<x-k::button>`, …) via `Blade::anonymousComponentPath`.

## Components

| Component | Props |
| --- | --- |
| `<x-k::button>` | `variant`: `primary` (default), `secondary`, `outline`, `ghost`, `danger` · `size`: `sm`, `md` (default), `lg` · `type` |
| `<x-k::badge>` | `variant`: `neutral` (default), `accent`, `success`, `warning`, `pending`, `info`, `error` / `danger` · `size`: `md` (default), `sm` |
| `<x-k::card>` | slot |
| `<x-k::metric-card>` | `label`, `value`, optional `trend` |
| `<x-k::input>` | `type` (default `text`) + standard HTML attributes |
| `<x-k::textarea>` | standard HTML attributes |
| `<x-k::label>` | `for` |
| `<x-k::checkbox>` | `label`, plus standard checkbox attributes (`name`, `checked`, `disabled`, …) |
| `<x-k::switch>` | `label`, plus standard checkbox attributes |
| `<x-k::alert>` | `tone`: `info` (default), `success`, `warning`, `danger` · `title` |
| `<x-k::progress>` | `value` (0–100), `show-value` |
| `<x-k::separator>` | `orientation`: `horizontal` (default), `vertical` |

## CSS sync

The Laravel CSS copies are generated from the workspace tokens and surface
packages. After changing tokens or surface styles, run from the repo root:

```bash
bun run tokens:build
bun run laravel:sync
```

`laravel/resources/css/tokens.css` and `surface.css` are generated files —
do not edit them manually.

## Notes

- All components rely on `--k-*` CSS variables; keep `tokens.css` loaded first.
- Radius is `10px` globally, matching the React package.
- The provided `layouts/app.blade.php` is optional; you can wire the CSS into
  your own layout.
