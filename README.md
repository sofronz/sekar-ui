# Karina

Admin dashboard **liquid glass monokrom** ala macOS — dirancang sebagai *design system* yang bisa dipakai ulang (React/Blade) dan dikonsumsi AI.

> Status: **pra-produksi (repo private)**. Belum stabil, desain masih diiterasi.

## Struktur

```
karina-admin/
├── packages/
│   ├── tokens/   @karina/tokens  — design tokens (CSS vars + TS + Tailwind preset)
│   ├── glass/    @karina/glass   — utility glass/vibrancy + fallback
│   └── react/    @karina/react   — komponen (Tier A/B/C-lite) + registry manifest
├── apps/
│   └── preview/  dashboard macOS (Vite + React + Tailwind) — showcase
├── laravel/      paket Composer blade (scaffold)
├── docs/
│   ├── README.md
│   └── lld/      Low Level Design per fitur (F-01 … F-08)
└── PLAN.md       High Level Design / roadmap
```

## Prasyarat

- [Bun](https://bun.sh) `1.4+` (package manager)
- Node.js `>= 20`

## Menjalankan

```bash
bun install
bun run dev        # build tokens lalu jalankan dashboard di http://localhost:5173
```

`dev` dan `build` otomatis men-generate tokens (`packages/tokens/dist`) sebelum menjalankan app.

## Scripts

| Script | Fungsi |
|--------|--------|
| `bun run dev` | build tokens + jalankan preview dev server |
| `bun run build` | build tokens + build preview |
| `bun run tokens:build` | generate tokens (CSS + TS + Tailwind preset) |
| `bun run typecheck` | typecheck semua paket |

## Design system

- **Monokrom**: accent hitam (`#1d1d1f`) di light / putih (`#f5f5f7`) di dark.
- **Vibrancy**: `backdrop-filter: blur()`, rim highlight, noise halus (`packages/glass`).
- **Mode**: light, dark (`[data-theme]`), high-contrast (`[data-contrast]`), reduced-transparency (`[data-transparency]` + media query).
- Tokens bersumber tunggal di `packages/tokens/src/core.tokens.json` → di-generate oleh `scripts/build.mjs`.

## Dokumentasi

- [`PLAN.md`](PLAN.md) — visi, roadmap fase, risiko.
- [`docs/README.md`](docs/README.md) — index LLD + status fitur.
- [`docs/lld/`](docs/lld) — detail teknis per fitur.

## Lisensi

MIT — lihat [`LICENSE`](LICENSE).
