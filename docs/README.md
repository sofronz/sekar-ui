# Karina — Dokumentasi

Folder ini berisi **LLD (Low Level Design)** per fitur. Tujuannya: saat eksekusi tidak bingung dan tidak melenceng dari arsitektur.

## Hubungan dokumen

| Dokumen | Level | Isi |
|---------|-------|-----|
| [`../PLAN.md`](../PLAN.md) | **HLD** | Visi, positioning, arsitektur berlapis, katalog fitur, roadmap fase, risiko |
| `docs/lld/*.md` | **LLD** | Detail teknis per fitur: struktur file, interface/tipe, alur, edge case, DoD |

**Aturan:** PLAN.md = "apa & kenapa". LLD = "bagaimana persisnya". Kalau implementasi butuh menyimpang dari LLD, **update LLD-nya dulu**, baru kode.

## Status fitur

| ID | Fitur | Fase | LLD | Status |
|----|-------|------|-----|--------|
| F-01 | Design Tokens | 0 | [lld/F-01](lld/F-01-design-tokens.md) | ✅ Selesai |
| F-02 | Glass Theme / CSS | 0 | [lld/F-02](lld/F-02-glass-theme.md) | ✅ Selesai |
| F-03 | Component Registry | 0–3 | [lld/F-03](lld/F-03-component-registry.md) | 🚧 Tier A + B + C-lite (DataTable/Chart) |
| F-04 | Admin Dashboard Template | 2+ | [lld/F-04](lld/F-04-admin-dashboard.md) | 🚧 MVP (shell macOS, Overview/Data/Settings) |
| F-05 | AI-Consumable Distribution | 2 | [lld/F-05](lld/F-05-ai-distribution.md) | 🟡 Draft |
| F-06 | Laravel Adapter | 4 | [lld/F-06](lld/F-06-laravel-adapter.md) | 🚧 Scaffold (Blade core) |
| F-07 | Docs Site | 2+ | [lld/F-07](lld/F-07-docs-site.md) | 🟡 Draft |
| F-08 | Quality Gate | lintas fase | [lld/F-08](lld/F-08-quality-gate.md) | 🟡 Draft |

Status: 🟡 Draft → ✅ Disetujui → 🚧 Dikerjakan → ✅ Selesai.

## Keputusan yang dikunci

| Hal | Nilai |
|-----|-------|
| Lead runtime | React / Next.js + Tailwind |
| Mulai dari | **React dulu** (Fase 0) |
| Nama design system | **Karina** (prefix token `--k-`) |
| AI-consumable (F-05) | Fase 2, bukan v1 |
| Data Table & Chart | Fase 3 |

## Template LLD (dipakai semua fitur)

1. **Tujuan & Scope**
2. **Dependensi** (fitur lain / package)
3. **Struktur File** (yang akan dibuat)
4. **Detail Teknis** (tipe/interface, config, data)
5. **Alur / Control Flow**
6. **Edge Case & Mitigasi**
7. **Definition of Done (DoD)**
8. **Pertanyaan Terbuka**
