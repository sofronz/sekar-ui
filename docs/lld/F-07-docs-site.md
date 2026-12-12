# F-07 · Docs Site — LLD

> Fase 2+ · Dependensi: F-03 (komponen), F-01/F-02.

## 1. Tujuan & Scope

Situs dokumentasi = sumber kebenaran untuk developer **dan** AI. Landing + per-komponen (preview, code, props, a11y) + panduan tokens + panduan AI-consumable.

Scope: docs site, skema halaman komponen, content MDX.
Bukan scope: registry build (F-05) — hanya mengonsumsi.

## 2. Dependensi
- Next.js (App Router) + MDX.
- Sumber preview dari `@karina/react` + paket preview/story.

## 3. Struktur File
```
apps/docs/
├── app/
│   ├── page.tsx                    # landing (showcase glass)
│   ├── docs/[...slug]/page.tsx     # render MDX
│   ├── components/[name]/page.tsx  # halaman komponen (auto)
│   └── layout.tsx
├── content/
│   ├── getting-started.mdx
│   ├── tokens.mdx
│   ├── ai.mdx                      # cara konsumsi AI
│   └── components/*.mdx            # per komponen
└── components/{preview,props-table,code-block}.tsx
```

## 4. Detail Teknis

### 4.1 Skema halaman komponen (auto-generate)
Tiap komponen: `Preview` (live) → `Code` (sumber registry) → `Props table` → `A11y notes` → `Usage`. Preview & code ditarik dari registry/manifest F-03 agar tidak duplikat.

### 4.2 Komponen docs
- `Preview`: render komponen dengan example.
- `PropsTable`: generate dari tipe props (ekstraksi sederhana / manual).
- `CodeBlock`: highlight + copy.

### 4.3 Halaman AI (`content/ai.mdx`)
Jelaskan prompt pack (F-05), cara `karina add`, cara inject brief ke AI tool.

## 5. Alur / Control Flow
1. Build docs memindai registry → halaman komponen.
2. MDX memberikan narrative/example.
3. Deploy statis.

## 6. Edge Case & Mitigasi

| Edge case | Mitigasi |
|-----------|----------|
| Preview & code drift dari sumber | Generate dari registry komponen, bukan copy manual. |
| Props table basi | Generate dari tipe; gagal build kalau mismatch (opsional). |
| Build lambat (banyak preview) | Rendering preview di client/islands terisolasi. |

## 7. Definition of Done
- [ ] Landing + getting-started + tokens + ai.
- [ ] Halaman komponen auto untuk tiap komponen terdaftar.
- [ ] Preview live + code dari sumber registry.
- [ ] Build statis sukses & deployable.

## 8. Pertanyaan Terbuka
- Pakai Fumadocs/Nextra atau custom Next.js? → default: custom Next.js + MDX agar kontrol penuh atas showcase glass.
