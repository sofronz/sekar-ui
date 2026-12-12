# F-06 · Laravel Adapter (Blade + Livewire) — LLD

> Fase 4 · Dependensi: F-01 (tokens), F-02 (glass CSS), F-03 (acuan komponen).

## 1. Tujuan & Scope

Menyediakan varian Blade + Livewire memakai **tokens & glass CSS yang sama** dengan React. Diferensiasi terbesar (AI paling lemah di ekosistem ini).

Scope: Blade components + Livewire variants untuk Tier A+B, template dashboard Laravel, distribusi Composer.
Bukan scope: parity Tier C penuh (Data Table kompleks boleh menyusul / pakai lib PHP).

## 2. Dependensi
- Laravel 11+, Blade, Livewire 3 (opsional, untuk komponen interaktif).
- CSS: `@karina/tokens` + `@karina/glass` via npm/CDN, atau publikasi aset.

## 3. Struktur File
```
laravel/
├── composer.json
├── src/
│   ├── KarinaServiceProvider.php     # register view + publish aset
│   └── View/Components/*.php          # class-based Blade komponen (opsional)
├── resources/
│   ├── views/components/
│   │   ├── button.blade.php
│   │   ├── card.blade.php
│   │   ├── input.blade.php
│   │   ├── dialog.blade.php
│   │   └── ... (Tier A+B)
│   ├── views/layouts/app.blade.php    # shell dashboard
│   └── css/karina.css                 # import tokens + glass
└── stubs/                             # template dashboard publishable
```

## 4. Detail Teknis

### 4.1 Konsumsi tema
Blade/asite pakai CSS var & `.k-glass-*` yang sama → identitas visual identik dengan React. Aset CSS di-publish lewat `php artisan vendor:publish`.

### 4.2 Pemetaan komponen
Komponen presentational = Blade komponen murni (`<x-k.button>`). Komponen interaktif (Dialog, Dropdown, Toast) = Livewire component atau Alpine.js untuk behavior ringan (meniru peran Radix). Pilih Alpine agar ringan tanpa build JS berat.

### 4.3 Pemetaan nilai React → Blade
| React | Blade/Livewire |
|-------|----------------|
| `cva` variant | prop `variant`/`size` → class map di PHP |
| `children` | `{{ $slot }}` |
| `forwardRef` | atribut langsung (Blade merge attributes) |
| Radix overlay | Alpine `x-data`/`x-show` + class glass |

### 4.4 Distribusi
Composer package `karina/laravel`; `view:...` + `vendor:publish` untuk aset & stub.

## 5. Alur / Control Flow
1. `composer require karina/laravel`.
2. `php artisan vendor:publish --tag=karina` (CSS + stub).
3. Pakai `<x-k.button variant="ghost">`.
4. Import `karina.css` di layout.

## 6. Edge Case & Mitigasi

| Edge case | Mitigasi |
|-----------|----------|
| Consumer tak punya Node/npm | Sediakan `dist` CSS yang bisa di-copy langsung, atau CDN. |
| Livewire vs Alpine pilihan | Default Alpine untuk overlay ringan; Livewire untuk state server (form besar). |
| Kontras di glass | Ikut aturan F-02 (surface solid untuk teks). |
| Tailwind consumer | Blade menggunakan class dari CSS hasil build, bukan wajib Tailwind di consumer. |

## 7. Definition of Done
- [ ] Paket Composer ter-install & aset publishable.
- [ ] Tier A+B tersedia sebagai `<x-k.*>`.
- [ ] Layout dashboard Laravel jalan dengan tema identik.
- [ ] Interaksi overlay dasar (dialog/dropdown) jalan via Alpine.
- [ ] Lolos a11y dasar (F-08 prinsip sama).

## 8. Pertanyaan Terbuka
- Wajib Livewire, atau Alpine cukup untuk v1? → default: Alpine untuk v1, Livewire opsional.
