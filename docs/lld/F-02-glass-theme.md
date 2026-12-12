# F-02 · Glass Theme / CSS — LLD

> Fase 0 · Dependensi: F-01 (tokens).

## 1. Tujuan & Scope

Implementasi visual **liquid glass** yang benar secara performa & aksesibilitas. Utility class glass surface yang memakai token, dengan fallback dan aturan pemakaian.

Scope: utility class, fallback tanpa `backdrop-filter`, penanganan `reduced-transparency`, aturan stacking/z-index, dokumentasi "blur budget".
Bukan scope: komponen utuh (itu F-03).

## 2. Dependensi
- Butuh CSS var dari F-01.

## 3. Struktur File
```
packages/glass/
├── package.json
├── src/
│   ├── base.css          # reset ringan + layer order
│   ├── glass.css         # utility .k-glass-*
│   ├── fallbacks.css     # @supports / reduced-transparency
│   └── glass.tailwind.css# (opsional) @apply-able utilities
└── dist/index.css
```

## 4. Detail Teknis

### 4.1 Utility class
```css
/* level blur berbeda, semua dari token */
.k-glass          { background: var(--k-color-surface-glass); backdrop-filter: blur(var(--k-blur-sm)); }
.k-glass-strong   { background: var(--k-color-surface-glass-strong); backdrop-filter: blur(var(--k-blur-lg)); }
.k-glass-border   { border: 1px solid var(--k-color-border-glass); }
```
Wajib sertakan `-webkit-backdrop-filter`.

### 4.2 Lapisan CSS (`@layer`)
```css
@layer base, components, utilities;
```
Base = reset; components = `.k-glass-*`; utilities = helper spacing/posisi. Menjaga urutan saat dikonsumsi.

### 4.3 Fallback
```css
@supports not (backdrop-filter: blur(1px)) {
  .k-glass, .k-glass-strong { background: var(--k-color-surface-solid); backdrop-filter: none; }
}
@media (prefers-reduced-transparency: reduce) {
  .k-glass, .k-glass-strong { background: var(--k-color-surface-solid); backdrop-filter: none; }
}
```

### 4.4 Stacking & z-index
Token skala layer: `--k-z-base/nav/overlay/modal/toast`. Aturan: **satu glass surface per stacking context** — overlay (modal/sheet) tidak menumpuk blur di atas blur. Portal overlay diposisikan di layer `modal`/`toast`.

### 4.5 Blur budget (aturan performa, wajib didokumentasikan)
- Blur **hanya** untuk surface aksen: sidebar, topbar, modal, sheet, card highlight, toast.
- **Jangan** pasang blur di tiap baris `<tr>` / item list besar.
- Hindari `backdrop-filter` bersarang.
- Uji target: list 200+ baris tetap ~60fps di Chrome & Safari mobile.

## 5. Alur / Control Flow
1. Import `@layer` + `base.css` + `glass.css` + `fallbacks.css` (atau `dist/index.css`).
2. Komponen menerapkan `.k-glass` + token spacing/radius.
3. Overlay (F-03) memakai layer z-index yang disediakan.

## 6. Edge Case & Mitigasi

| Edge case | Mitigasi |
|-----------|----------|
| Safari nested blur pecah | Larang nesting; overlay pakai surface opak/tint di atas konten tanpa blur ganda. |
| `backdrop-filter` drop frame | Blur budget; jangan di list besar. |
| Kontras teks jebol | Pakai `--k-color-text` di atas `--k-color-surface-glass` yg sudah di-audit; sediakan `.k-glass-strong` untuk area teks kritis. |
| Print | Media print → paksa opak. |
| High contrast mode | Sudah via token mode (F-01). |

## 7. Definition of Done
- [ ] `.k-glass`, `.k-glass-strong`, `.k-glass-border` jalan di Chrome/Safari/Firefox.
- [ ] Fallback solid saat tanpa `backdrop-filter` & reduce-transparency.
- [ ] z-index token terdokumentasi; overlay tidak nesting blur.
- [ ] Panduan blur budget tertulis di docs.
- [ ] Uji 200-baris list 60fps + audit kontras lolos (dibantu F-08).

## 8. Pertanyaan Terbuka
- Perlu varian `.k-glass-subtle` (blur sangat kecil) untuk toolbar? → default: ya, tambah `--k-blur-xs`.
