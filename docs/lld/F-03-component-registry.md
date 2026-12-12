# F-03 · Component Registry — LLD

> Fase 0–3 · Dependensi: F-01, F-02, Radix UI.

## 1. Tujuan & Scope

Komponen setara shadcn (~50), diraih bertahap. **Behavior dari headless primitives (Radix); kita hanya styling glass.** Modeling distribusi "copy-paste, user punya kodenya".

Scope: komponen Tier A/B/C, konvensi internal, manifest registry per komponen, pemetaan primitive.
Bukan scope: CLI `add` (itu F-05) — tapi manifest di sini harus sudah siap dikonsumsi F-05.

## 2. Dependensi
- `@radix-ui/react-*` (per komponen), `class-variance-authority`, `clsx`, `tailwind-merge`.
- F-01 tokens, F-02 glass utilities.

## 3. Struktur File (per komponen)
```
packages/react/src/components/button/
├── button.tsx            # implementasi (cva variants)
├── button.types.ts       # props (opsional, bisa inline)
└── registry.json         # manifest untuk distribusi
packages/react/src/lib/
├── cn.ts                 # clsx + tailwind-merge
└── utils.ts
```

## 4. Detail Teknis

### 4.1 Konvensi internal komponen
- **`forwardRef`** untuk semua komponen yang meneruskan ref (elemen DOM).
- **`cva`** untuk varian (variant, size, tone).
- Atribut **`data-slot="..."`** di sub-elemen untuk styling & test.
- Client component overlay/interaktif → `"use client"` di atas file (kompatibel RSC).
- Tidak ada warna/blur hardcode — selalu token/utility.

Contoh kontrak:
```tsx
/** Tombol Karina dengan varian glass. Meneruskan ref ke <button>. */
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> { asChild?: boolean }
export const Button: React.ForwardRefExoticComponent<ButtonProps & React.RefAttributes<HTMLButtonElement>>;
```

### 4.2 Manifest registry (format shadcn-compatible)
```json
{
  "name": "button",
  "type": "registry:ui",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": ["utils"],
  "files": [{ "path": "components/button/button.tsx", "type": "registry:ui" }]
}
```
`registryDependencies` menunjuk ke komponen/utility yang wajib ikut (mis. `utils`, `tokens`).

### 4.3 Pemetaan primitive & build order
| Tier | Komponen | Primitive |
|------|----------|-----------|
| A | Button, Input, Textarea, Label, Badge, Card, Separator, Skeleton, Spinner, Kbd, Avatar, Alert, Aspect Ratio, Toggle, Progress, Switch, Checkbox, Radio, Slider, Breadcrumb | DOM/Radix form & misc |
| B | Dialog, Sheet, Drawer, Popover, Tooltip, Hover Card, Dropdown Menu, Context Menu, Menubar, Navigation Menu, Select, Combobox, Command, Toast/Sonner | Radix |
| C | Data Table (TanStack), Chart (Recharts), Form (RHF+Zod), Calendar/Date Picker, Carousel, Resizable, Sidebar, Input OTP | TanStack/Recharts/custom |

Build order = Fase 0 A-inti → Fase 1 B → Fase 2 komposisi → Fase 3 C-berat.

### 4.4 Integrasi overlay + glass
Overlay Radix (Portal) diposisikan pakai z-index token F-02; surface overlay memakai `.k-glass-strong` (opak-ish, tanpa blur ganda). `Command`/`Select`/`Popover` pakai pola sama.

## 5. Alur / Control Flow
1. Pilih komponen + primitive.
2. Implement `*.tsx` (cva + forwardRef + data-slot), styling token/glass.
3. Tambah `registry.json`.
4. Tambah preview/story (F-08) + dokumentasi (F-07).
5. Lolos DoD → tandai selesai.

## 6. Edge Case & Mitigasi

| Edge case | Mitigasi |
|-----------|----------|
| RSC vs client boundary | Tandai `"use client"` hanya di komponen interaktif; primitif presentational tetap server-safe. |
| `asChild` (Slot) + ref | Pakai Radix `Slot`; pastikan ref diteruskan. |
| Focus trap overlay + style | Test keyboard + focus ring glass. |
| Variant membengkak | Batasi variant di cva; jangan bikin prop boolean tak terhingga. |
| Konsistensi antar komponen | Wajib token; lint hardcode (F-08). |

## 7. Definition of Done (per komponen)
- [ ] `*.tsx` dengan cva + forwardRef + `data-slot`.
- [ ] Styling penuh dari token/glass; dark mode OK.
- [ ] Keyboard nav + focus ring + ARIA sesuai primitive.
- [ ] `registry.json` valid (dependency + registryDependencies).
- [ ] Muncul di preview + docs.
- [ ] Lolos F-08 (a11y + visual).

## 8. Pertanyaan Terbuka
- Komponen `Sidebar` (Tier C) ditaruh di paket komponen atau khusus template? → default: paket komponen, karena dipakai ulang di Laravel nanti.
