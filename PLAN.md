# Karina — Implementation Plan

> **Status:** Draft v0.1 — menunggu review.
> **Cara pakai:** Dokumen ini adalah *master plan* untuk development besar. Review per nomor.
> Bagian yang perlu revisi / didiskusikan ditandai dengan **[❓ PERLU KEPUTUSAN]**.

---

## 0. TL;DR — Apa yang kita bangun

**Karina adalah *liquid glass design system* yang bisa dikonsumsi AI maupun developer, dengan admin dashboard template sebagai wajahnya.**

Bukan "satu admin dashboard lagi". Bukan "clone shadcn ke-3". Produk aslinya adalah:

1. **Design language liquid glass** yang konsisten lintas halaman (bukan drift seperti output AI).
2. **Distribusi machine-readable** — registry copy-paste (shadcn-style) + tokens + prompt pack + (opsional) MCP server, supaya AI menarik *punya kita*, bukan generate dari nol.
3. **Ownership model** — user punya kodenya, backend-agnostic.

Template admin = demo/marketing. Aset inti = tokens + glass CSS + registry.

---

## 1. Ringkasan & Pendekatan Teknis

### 1.1 Positioning (kenapa ini bertahan di era AI)

AI meng-commoditize "admin dashboard generik". AI **tidak** meng-commoditize:

- **Taste & konsistensi** — AI drift antar halaman; sistem tidak.
- **Glass yang benar secara produksi** — performa `backdrop-filter`, kontras WCAG, quirk Safari, `prefers-reduced-transparency`. AI sering lupa.
- **Distribusi yang bisa dikonsumsi AI** — jadi input AI, bukan korban AI.
- **Kedalaman framework non-React** (Laravel/Blade/Livewire) — di sini AI paling lemah.
- **Ownership** — tanpa lock-in dependency.

### 1.2 Keputusan stack

| Keputusan | Pilihan | Alasan |
|-----------|---------|--------|
| **Lead runtime** | React / Next.js + Tailwind | Ekosistem AI-native (v0) berbasis React; registry shadcn-compatible → **bisa dikonsumsi AI**. |
| **Moat kedua** | Laravel (Blade + Livewire) | AI paling lemah di sini + pasar tidak jenuh + kekuatan persona kita. |
| **Core portable** | Design tokens + glass CSS (framework-agnostic) | Aset yang sama dipakai React & Laravel. |
| **Model distribusi** | Registry copy-paste (bukan runtime npm lib) | Meniru kekuatan shadcn: user memiliki kode, tanpa lock-in. |

> **[❓ PERLU KEPUTUSAN]** Urutan mulai: React dulu atau Laravel dulu? Default plan: **React dulu** (menghasilkan showcase + basis registry), Laravel menyusul sebagai differensiasi. (YA GINI DULU GPP INI)

### 1.3 Arsitektur berlapis (monorepo)

```
Layer 0 — Tokens            @karina/tokens       CSS vars: warna, blur, gradient, elevation, radius, spacing, typography, dark/light, high-contrast
Layer 1 — Glass theme       @karina/glass        Utility/CSS: glass surface, fallback, perf rules (Tailwind preset + plain CSS)
Layer 2 — Components        @karina/react        Registry komponen shadcn-style (Tier A/B/C)
Layer 2b— Laravel adapter   karina/laravel       Blade components + Livewire variants (pakai tokens+CSS yang sama)
Layer 3 — Templates         apps/dashboard       Admin dashboard (Next.js) — komposisi komponen
         Supporting         apps/docs, apps/preview (Storybook), tools/cli, mcp
```

**Prinsip kunci:** komponen tidak boleh tahu soal layout admin. Dashboard hanya merangkai. Semua visual berasal dari tokens + glass CSS (tidak ada warna/blur hardcode di komponen).

---

## 2. Katalog Fitur

Setiap fitur diberi ID agar bisa dirujuk di issue/MR. **[Scope]** = masuk fase berapa.

### F-01 · Design Tokens — `[Fase 0]`
Fondasi visual seluruh produk. Semua warna, blur level, gradient, elevation, radius, spacing, dan tipografi sebagai CSS custom properties.

**Detail:**
- Token semantik (bukan nilai mentah): `--surface-glass`, `--surface-glass-strong`, `--border-glass`, `--blur-sm/md/lg`, `--elevation-*`.
- Mode: **light**, **dark**, **high-contrast**, **reduce-transparency**.
- Output: CSS vars + Tailwind theme config + TypeScript type-safe token map.

**Acceptance:** dua tema (light/dark) + otomatis degrade ke solid di `prefers-reduced-transparency`.

---

### F-02 · Glass Theme / CSS — `[Fase 0]`
Implementasi visual liquid glass yang **benar secara performa & aksesibilitas**.

**Detail:**
- Utility `.glass-surface`, `.glass-panel`, `.glass-modal` dengan level blur berbeda.
- **Aturan perf:** blur hanya pada surface aksen (nav, modal, card highlight) — bukan tiap baris tabel.
- Fallback untuk browser tanpa `backdrop-filter` (blur → solid tint).
- Nested `backdrop-filter` dikelola (satu glass surface per stacking context) — hindari komposisi pecah di Safari.
- Kontras teks dijaga di atas permukaan transparan.

**Acceptance:** audit kontras WCAG AA lolos; 60fps di list besar; tidak pecah di Safari.

---

### F-03 · Component Registry — `[Fase 0–3, bertahap]`
Komponen setara shadcn (~50), diraih bertahap **tanpa menulis behavior dari nol** — behavior dari headless primitives (Radix), kita hanya "mengecat" glass.

**Katalog per tier:**

| Tier | Komponen | Primitive | Biaya |
|------|----------|-----------|-------|
| **A — Skin murni** | Button, Badge, Input, Textarea, Label, Separator, Skeleton, Spinner, Kbd, Avatar, Card, Alert, Aspect Ratio, Toggle, Progress, Switch, Checkbox, Radio, Slider, Breadcrumb | dasar/Radix form primitives | Murah |
| **B — Overlay** | Dialog, Sheet, Drawer, Popover, Tooltip, Hover Card, Dropdown Menu, Context Menu, Menubar, Navigation Menu, Select, Combobox, Command, Toast/Sonner | Radix | Sedang (kerja: glass surface + z-index/portal) |
| **C — Kompleks** | Data Table (TanStack), Chart (Recharts), Form (RHF+Zod), Calendar/Date Picker, Carousel, Resizable, Sidebar (layout system), Input OTP | TanStack/Recharts/custom | Mahal |

**Acceptance per komponen:** styled + keyboard nav + focus ring glass + dark mode + muncul di docs/preview + punya dependency manifest (format registry).

---

### F-04 · Admin Dashboard Template — `[Fase 2+]`
Wajah produk. Bukan sekadar "jalan", tapi showcase konsistensi design language.

**Halaman MVP:**
- **Overview / Analytics** — kartu statistik glass, chart.
- **Data / CRUD list** — basic table + filter + pagination (Data Table penuh di Fase 3).
- **Form / Create-Edit** — form validation glass.
- **Auth** — login, register, forgot (layout glass).
- **Settings / Profile.**
- **Empty states, error pages (404/500), skeleton loading.**
- **Dark/Light toggle** + reduced-transparency demo.

**Acceptance:** semua halaman konsisten secara visual, responsive, a11y lolos.

---

### F-05 · AI-Consumable Distribution — `[Fase 2]` **[❓ PERLU KEPUTUSAN]** apakah masuk v1
Kita menang kalau AI **menarik** komponen kita, bukan generate sendiri.

**Detail:**
- **Registry schema** kompatibel shadcn (`registry.json` + dependency manifest per komponen).
- **CLI** `karina add <component>` (meniru `shadcn add`).
- **Prompt pack** — "design system brief" ringkas yang di-inject ke prompt AI agar output on-brand.
- **MCP server** (opsional) — expose registry ke Cursor/Claude/v0.

**Acceptance:** AI tool bisa `add` komponen kita dan hasilnya langsung memakai tokens glass.

---

### F-06 · Laravel Adapter (Blade + Livewire) — `[Fase 4]`
Diferensiasi terbesar (AI paling lemah di sini).

**Detail:** Blade components + Livewire variants memakai tokens & glass CSS yang sama. Distribusi via Composer package.

**Acceptance:** parity komponen inti (Tier A+B) di Blade; template dashboard Laravel jalan.

---

### F-07 · Docs Site — `[Fase 2+]`
Landing + dokumentasi komponen + showcase template. Sumber kebenaran untuk developer & AI.

**Detail:** per-komponen (preview, code, props, a11y notes), panduan tokens, panduan AI-consumable.

---

### F-08 · Quality Gate — `[lintas fase]`
- **a11y:** kontras, focus ring, keyboard nav, `prefers-reduced-transparency`, `prefers-contrast`.
- **Perf:** budget `backdrop-filter`, uji mobile Safari, uji list besar.
- **Testing:** visual regression + unit behavior komponen.

---

## 3. Struktur File / Monorepo Terdampak

```
karina-admin/
├── PLAN.md                      ← dokumen ini
├── package.json                 (workspace root: pnpm/turbo)
├── packages/
│   ├── tokens/                  @karina/tokens   — CSS vars + TS map (F-01)
│   ├── glass/                   @karina/glass    — utility CSS + Tailwind preset (F-02)
│   └── react/                   @karina/react    — komponen + registry (F-03)
├── apps/
│   ├── dashboard/               template Next.js admin (F-04)
│   ├── docs/                    docs site (F-07)
│   └── preview/                 Storybook/preview (dev)
├── tools/
│   └── cli/                     `karina add` (F-05)
└── laravel/                     paket Blade + Livewire (F-06)
```

---

## 4. Roadmap Fase

| Fase | Fokus | Deliverable | Komponen |
|------|-------|-------------|----------|
| **0** | Fondasi | Tokens + Glass CSS + Tier A inti | Button, Input, Card, Badge, Toggle |
| **1** | Overlay | Tier B | Dialog, Dropdown, Sheet, Tooltip, Select, Toast |
| **2** | Komposisi + Distribusi | Dashboard MVP + Registry + Docs + AI pack | Table dasar, Tabs, Sidebar, Form, Date |
| **3** | Tier C berat | Near-parity | Data Table, Chart, Calendar/DatePicker |
| **4** | Long-tail + Laravel | Parity penuh + adapter Laravel | Menubar, Context Menu, Nav Menu, OTP, Carousel + Blade/Livewire |

**Aturan:** parity penuh = **tujuan akhir, bukan syarat rilis v1**. Jangan tunggu 50 komponen selesai baru publish.

---

## 5. Langkah Eksekusi Detail (Fase 0)

1. Inisialisasi monorepo (workspace pnpm/turbo) + konvensi lint/format.
2. **F-01:** defisikan token semantik + tema light/dark/high-contrast/reduce-transparency; generate CSS vars + TS map + Tailwind config.
3. **F-02:** implement utility glass surface + fallback + aturan perf; dokumentasikan batas blur.
4. **F-03 (Tier A inti):** Button, Input, Textarea, Card, Badge, Toggle — styled penuh, keyboard nav, focus ring glass, dark mode.
5. Setup Storybook/preview untuk validasi visual.
6. **Quality gate awal:** audit kontras + uji `prefers-reduced-transparency` + uji Safari.
7. Review demo Tier A → lanjut Fase 1.

---

## 6. Analisis Risiko & Edge Case

| Risiko | Dampak | Mitigasi |
|--------|--------|----------|
| Scope creep "selengkap shadcn dulu baru rilis" | Project tidak pernah rilis | Parity = tujuan akhir; ship per fase (Tier A → B → C). |
| `backdrop-filter` mahal / drop frame | UX buruk terutama mobile Safari | Blur hanya di surface aksen; fallback solid; uji list besar. |
| Nested `backdrop-filter` pecah (Safari) | Tampilan rusak di overlay bertumpuk | Satu glass surface per stacking context; hindari blur bersarang. |
| Kontras teks jebol di atas transparan | Gagal WCAG, tidak bisa dipakai serius | Token kontras tinggi + audit a11y + varian solid. |
| Drift visual antar halaman | Kehilangan keunggulan "konsisten" | Semua dari tokens; lint komponen (tidak boleh hardcode warna/blur). |
| AI-consumable dianggap "nice to have" | Kehilangan moat utama era AI | Putuskan apakah masuk v1 **[❓]**. |
| Maintenance 3 framework | Burnout | Core portable (tokens/CSS); adapter tipis; Laravel belakangan. |

---

## 7. Keputusan yang Menunggu Konfirmasi

1. **[❓] Urutan mulai:** React dulu (default) atau Laravel dulu? -> REACT DULU GPP
2. **[❓] AI-consumable (F-05):** masuk v1, atau menyusul di Fase 2? MASUK V1
3. **[❓] Nama/branding:** pakai "Karina" sebagai nama design system, atau mau nama lain? YA NAMANYA KARINA AJA
4. **[❓] Tier C scope:** Data Table + Chart wajib di v1, atau boleh menyusul Fase 3? WAJIB DI V1
