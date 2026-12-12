# F-08 · Quality Gate — LLD

> Lintas fase · Dependensi: semua fitur.

## 1. Tujuan & Scope

Menjaga standar **aksesibilitas, performa, dan konsistensi visual** agar Karina layak produksi dan berbeda dari output AI yang "asal jalan".

Scope: a11y checks, perf budget, testing (unit/visual), CI.
Bukan scope: fitur produk; ini gate untuk semua.

## 2. Dependensi
- Vitest + Testing Library, Playwright (visual regression), axe.
- Storybook/preview (paket F-03).

## 3. Struktur File
```
tooling/
├── eslint-config-karina/          # termasuk rule larangan hardcode warna/blur
├── ci/                            # script audit & test
└── playwright/                    # test visual
.github/workflows/ci.yml
```

## 4. Detail Teknis

### 4.1 Aksesibilitas
- Audit kontras (axe + manual) untuk semua komponen & halaman.
- Keyboard nav + focus ring di tiap komponen interaktif.
- Uji `prefers-reduced-transparency` & `prefers-contrast`.
- Target: WCAG AA.

### 4.2 Performa
- Blur budget (F-02): uji list 200+ baris, target ~60fps.
- Lighthouse di dashboard template (perf ≥ threshold).
- Uji matrix Safari (desktop + mobile iOS) untuk `backdrop-filter`.

### 4.3 Konsistensi
- Lint custom: **larang** nilai warna/blur hardcode di paket komponen (harus token/utility).
- Visual regression Playwright untuk komponen kunci.

### 4.4 Testing
- Unit: behavior + keyboard (Testing Library).
- Visual: snapshot Playwright.
- Storybook: setiap komponen punya story (light/dark/reduced).

### 4.5 CI
Pipeline: lint → typecheck → unit → visual → a11y → build. MR gagal kalau salah satu merah.

## 5. Alur / Control Flow
1. Developer commit → CI jalan.
2. Lint (termasuk rule hardcode) + typecheck.
3. Unit + visual + a11y.
4. Build paket & apps. Merge hanya jika hijau.

## 6. Edge Case & Mitigasi

| Edge case | Mitigasi |
|-----------|----------|
| Visual snapshot flaky (font/OS) | Render di Docker image tetap; threshold toleransi. |
| axe false-positive | Allowlist dengan justifikasi tertulis. |
| Perf uji di CI lambat | Jalankan perf subset / nightly, bukan tiap MR. |

## 7. Definition of Done
- [ ] ESLint config + rule larangan hardcode aktif.
- [ ] Unit + visual + a11y test berjalan di CI.
- [ ] Lighthouse + uji Safari terdokumentasi hasilnya.
- [ ] Semua komponen punya story (light/dark/reduced).

## 8. Pertanyaan Terbuka
- Threshold Lighthouse & fps target final? → default: LH perf ≥ 90 dashboard, fps ≥ 55 list besar.
