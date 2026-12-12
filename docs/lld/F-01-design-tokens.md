# F-01 · Design Tokens — LLD

> Fase 0 · Dependensi: tidak ada (fondasi).

## 1. Tujuan & Scope

Satu sumber kebenaran untuk seluruh nilai visual (warna, blur, gradient, elevation, radius, spacing, tipografi) sebagai **CSS custom properties** + map TypeScript. Semua komponen & tema mengambil dari sini. **Tidak boleh ada warna/blur hardcode di luar token.**

Scope: token semantik, mode light/dark/high-contrast/reduced-transparency, output CSS + TS + Tailwind preset.
Bukan scope: komponen, layout.

## 2. Dependensi

- Tidak ada package runtime.
- Build: `style-dictionary` atau generator ringan sendiri (lihat §4.4).

## 3. Struktur File

```
packages/tokens/
├── package.json
├── src/
│   ├── core.tokens.json        # nilai mentah terpusat (source of truth)
│   ├── semantic.css            # pemetaan semantic → var (generated/first-hand)
│   ├── themes/
│   │   ├── light.css
│   │   ├── dark.css
│   │   ├── high-contrast.css
│   │   └── reduce-transparency.css
│   ├── index.ts                # typed token map (export const k)
│   └── tailwind-preset.js      # map token → theme Tailwind
└── dist/                       # hasil build (css + ts)
```

## 4. Detail Teknis

### 4.1 Prefix & konvensi penamaan
Semua CSS var pakai prefix `--k-`. Token **semantik** (bukan mentah) di layer komponen:

```
--k-color-surface
--k-color-surface-glass
--k-color-surface-glass-strong
--k-color-border-glass
--k-color-text
--k-color-text-muted
--k-blur-sm | --k-blur-md | --k-blur-lg
--k-elevation-1..4
--k-radius-sm|md|lg|xl
--k-gradient-accent
--k-space-*
--k-font-*
```

### 4.2 Tipe (TypeScript)
```ts
/** Map token semantik yang ter-type; dipakai di tema/props & guard lint. */
export interface KTokens {
  color: { surface: string; surfaceGlass: string; /* ... */ };
  blur: { sm: string; md: string; lg: string };
  elevation: { 1: string; 2: string; 3: string; 4: string };
  radius: { sm: string; md: string; lg: string; xl: string };
}
export const k: KTokens;
```

### 4.3 Mode & aktivasi
- Default: `:root` = light.
- Dark: `[data-theme="dark"]` (bukan `.dark` agar tidak bentrok) — set di `<html>`.
- High contrast: `[data-contrast="high"]`.
- Reduce transparency: `@media (prefers-reduced-transparency: reduce)` **dan** override manual `[data-transparency="reduced"]` (untuk demo/toggle).
- Token glass otomatis jadi opak saat reduce-transparency.

### 4.4 Build
`core.tokens.json` → generator menghasilkan `semantic.css`, `themes/*`, `index.ts`, `tailwind-preset.js`. Alasan pakai JSON terpusat: satu tempat ubah nilai, semua output sinkron. Generator boleh sederhana (Node script) — tidak perlu style-dictionary penuh di v1.

### 4.5 Tailwind preset
Map `--k-*` ke `theme.extend` (colors, borderRadius, backdropBlur, boxShadow) agar `bg-surface-glass`, `backdrop-blur-md`, dll. tersedia.

## 5. Alur / Control Flow
1. Edit `core.tokens.json`.
2. Build → output CSS vars + TS + Tailwind preset.
3. Consumer import `semantic.css` + `themes/*` + preset.
4. SSR: inject attribute `data-theme` di `<html>` dari cookie/preferensi (lihat F-04 no-flash).

## 6. Edge Case & Mitigasi

| Edge case | Mitigasi |
|-----------|----------|
| Flash tema salah (SSR) | Script inline kecil sebelum paint di `<head>` set `data-theme` dari localStorage/cookie. |
| Consumer lupa import theme CSS | Dokumentasikan import order; sediakan `@karina/tokens/all.css` bundel. |
| `prefers-contrast: more` | Petakan ke `high-contrast` juga. |
| Token hilang di runtime | Vars punya fallback default di `:root`. |

## 7. Definition of Done
- [ ] `core.tokens.json` lengkap (color/blur/elevation/radius/space/font/gradient).
- [ ] 4 mode menghasilkan CSS valid; reduce-transparency → glass opak.
- [ ] `k` typed map bisa di-`import` tanpa error TS.
- [ ] Tailwind preset menghasilkan utility `bg-surface-glass`, `backdrop-blur-*`, `shadow-elevation-*`.
- [ ] Tidak ada nilai visual hardcode di paket lain (dijaga lint nanti, F-08).

## 8. Pertanyaan Terbuka
- Perlu font variable (Inter/Geist) di-bundle, atau biarkan consumer pilih? → default: sediakan rekomendasi, tidak bundle file font.
