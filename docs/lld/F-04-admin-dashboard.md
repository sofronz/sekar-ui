# F-04 · Admin Dashboard Template — LLD

> Fase 2+ · Dependensi: F-03 (komponen), F-01, F-02.

## 1. Tujuan & Scope

Wajah produk: admin dashboard Next.js yang **merangkai** komponen jadi showcase konsisten. Bukan menambah logic visual di level halaman — halaman hanya komposisi.

Scope: shell layout (sidebar/topbar), halaman MVP, mock data layer, state minimal, responsive, loading/empty/error states.
Bukan scope: backend nyata (pakai mock/adapter), auth server-side.

## 2. Dependensi
- Next.js (App Router) + Tailwind.
- `@karina/react` (F-03), tokens + glass (F-01/F-02).

## 3. Struktur File
```
apps/dashboard/
├── app/
│   ├── layout.tsx                 # root: import CSS, set data-theme (no-flash)
│   ├── (auth)/login/page.tsx
│   ├── (auth)/register/page.tsx
│   ├── (app)/layout.tsx           # shell: Sidebar + Topbar
│   ├── (app)/overview/page.tsx
│   ├── (app)/data/page.tsx        # CRUD list
│   ├── (app)/data/new/page.tsx
│   ├── (app)/settings/page.tsx
│   ├── error.tsx | not-found.tsx | loading.tsx
│   └── globals.css
├── components/
│   ├── shell/{sidebar,topbar,theme-toggle}.tsx
│   └── dashboard/{stat-card,data-columns}.tsx
├── lib/data/                      # mock data + adapter (ganti ke API nanti)
└── next.config.js
```

## 4. Detail Teknis

### 4.1 Shell layout
`(app)/layout.tsx` merangkai `Sidebar` + `Topbar` + `<main>`. Glass dipakai di sidebar & topbar (`k-glass`), konten utama di atas surface solid agar kontras aman.

### 4.2 Halaman MVP
| Halaman | Komponen yang dipakai |
|---------|----------------------|
| Overview | Stat Card, Chart (Fase 3), Tabs, Badge |
| Data list | Data Table (basic), Input filter, Pagination, Dropdown (row action) |
| Create/Edit | Form (RHF+Zod), Input, Select, Date |
| Login/Register/Forgot | Card, Input, Button, Alert |
| Settings | Tabs, Switch, Form |
| Error/Empty | Empty state, Alert, Button |

### 4.3 Data layer
`lib/data/*` menyediakan fungsi async (mock) dengan tipe jelas; halaman memanggil lewat Server Component. Saat backend nyata tersedia, **hanya** file di `lib/data` yang diganti — halaman tidak berubah. Ini menjaga separation of concerns.

### 4.4 State
Sebisa mungkin Server Component; client state hanya untuk interaksi lokal (toggle sidebar, filter table ringan). Hindari global store di v1.

### 4.5 No-flash theme
`app/layout.tsx` inject `<script>` kecil di `<head>` yang set `data-theme` sebelum paint dari `localStorage`.

## 5. Alur / Control Flow
1. Root layout import `@karina/tokens` + `@karina/glass` CSS, pasang `data-theme`.
2. `(app)/layout` render shell.
3. Halaman memanggil `lib/data` (async) → render komponen.
4. Interaksi lokal → client component kecil.

## 6. Edge Case & Mitigasi

| Edge case | Mitigasi |
|-----------|----------|
| Flash tema | Script inline no-flash (§4.5). |
| Loading lambat | `loading.tsx` + Skeleton per halaman. |
| Data kosong | Empty state komponen. |
| Error render | `error.tsx` boundary. |
| Mobile | Sidebar → Sheet (drawer) di breakpoint kecil. |
| Kontras di atas glass | Konten teks di surface solid, glass hanya aksen. |

## 7. Definition of Done
- [ ] Shell responsive (desktop + mobile drawer).
- [ ] Semua halaman MVP ada & konsisten visual.
- [ ] Loading/empty/error state untuk tiap halaman data.
- [ ] Ganti mock → API hanya menyentuh `lib/data`.
- [ ] Lolos F-08 (a11y + visual regression).

## 8. Pertanyaan Terbuka
- Perlu halaman billing/profile tambahan untuk showcase? → default: profile di settings; billing menyusul sebagai premium block.
