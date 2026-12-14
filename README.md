# Sekar

Design system admin dashboard berbasis **cream + ink** dengan satu aksen ungu,
sudut 4px, dan *pop shadow* keras. Dipakai ulang untuk React dan Blade.

> Status: pra-produksi (repo private). Design masih diiterasi.

## Karakter visual

| Aspek | Nilai |
|---|---|
| Background | `#FFF8EC` (cream) |
| Teks / border | `#1B1530` (ink) |
| Primary | `#7C4DFF` (grape) |
| Radius | 10px seragam |
| Shadow | `4px 4px 0 #1B1530` (offset keras, tanpa blur) |
| Font | Fredoka (display) · Plus Jakarta Sans (body) |
| Tema | **light only** |

## Struktur

```
sekar-admin/
├── packages/
│   ├── tokens/   @sekar/tokens  — design tokens → CSS vars + TS + Tailwind preset
│   ├── surface/  @sekar/surface — panel, efek, base (pengganti "glass")
│   ├── react/    @sekar/react   — komponen React (Radix-based)
│   └── icons/    @sekar/icons   — kontrak ikon (Lucide)
├── apps/
│   └── preview/  dashboard (Vite + React + Tailwind) — showcase, Components, Pages
├── laravel/      adapter Blade (memakai tokens + surface)
└── PLAN.md       arsitektur & roadmap
```

## Prasyarat

- Bun ≥ 1.4
- Node ≥ 20

## Perintah

```sh
bun install
bun run dev        # generate token + jalankan preview
bun run build      # generate token + build preview
bun run typecheck
bun run tokens:build
```

## Token

Sumber kebenaran: `packages/tokens/src/core.tokens.json`.
Hasil generate di-commit di `packages/tokens/dist/` dan dikonsumsi lewat
`@sekar/tokens/tokens.css` + `@sekar/tokens/tailwind-preset`.

Kelompok token: `radius`, `space`, `font`, `fontSize`, `fontWeight`,
`lineHeight`, `letterSpacing`, `z`, `elevation`, `pop`, `gradient`, `color`.

## Aturan styling

1. **Jangan hardcode warna/radius/shadow.** Selalu pakai token atau utility
   dari preset (`bg-surface`, `border-border`, `shadow-pop-md`, dst).
2. **Permukaan memakai `.k-panel` / `.k-panel-alt` / `.k-panel-inset`.**
   Tidak ada `backdrop-filter` atau gradient transparan.
3. **Satu aksen.** Semua elemen interaktif memakai `--k-color-accent*`.
4. **Radius 10px.** Tidak ada sudut bulat; `rounded-full` juga 4px.
5. Ikuti pola yang sudah ada di `packages/react/src/components/*`.
