# Karina untuk Laravel (Blade)

Paket Blade memakai **tokens & glass CSS yang sama** dengan versi React, sehingga
identitas visual identik. Fase ini adalah **scaffold**: komponen inti (Button,
Badge, Card, Input) + layout. Parity penuh Tier A/B menyusul.

## Instalasi

```bash
composer require karina/laravel
php artisan vendor:publish --tag=karina-assets
```

Publikasikan aset token & glass (sekali), agar `vendor/karina/*.css` lengkap:

```bash
# dari paket npm / repo
cp packages/tokens/dist/tokens.css   public/vendor/karina/tokens.css
cp packages/glass/src/base.css       public/vendor/karina/glass.css   # atau gabungan
```

## Pemakaian

```blade
<x-layouts.app> {{-- resource view dari paket; atau pakai layout sendiri --}}
    <x-k::card>
        <x-k::badge variant="success">Aktif</x-k::badge>
        <x-k::input placeholder="Cari…" />
        <x-k::button variant="primary">Simpan</x-k::button>
    </x-k::card>
</x-layouts.app>
```

Komponen anonymous tersedia sebagai `x-k::{nama}` (Laravel ≥ 9.32).

## Komponen tersedia

- `<x-k::button variant="primary|secondary|ghost|outline|danger" size="sm|md|lg">`
- `<x-k::badge variant="neutral|accent|success|warning|danger">`
- `<x-k::card>`
- `<x-k::input type="…">`

## Catatan

- `karina.css` memakai variabel `--k-*`; pastikan `tokens.css` dimuat lebih dulu.
- Ini scaffold Fase 4; interaksi overlay (dialog/dropdown) via Alpine menyusul.
