# Sekar UI

[![npm version](https://img.shields.io/npm/v/%40sofronzz%2Fsekar-ui?color=%237C4DFF&label=npm)](https://www.npmjs.com/package/@sofronzz/sekar-ui)
[![npm downloads](https://img.shields.io/npm/dm/%40sofronzz%2Fsekar-ui?color=%237C4DFF)](https://www.npmjs.com/package/@sofronzz/sekar-ui)
[![license MIT](https://img.shields.io/badge/license-MIT-1B1530)](LICENSE)
[![react >=18](https://img.shields.io/badge/react-%3E%3D18-1B1530)](https://react.dev)

**Sekar UI** is an opinionated admin dashboard design system for React: cream +
ink palette, a single purple accent, 10px radii, and hard "pop" shadows. One
package ships everything you need — components, icons, design tokens, fonts,
and compiled CSS — so you can install once and start building.

```sh
bun add @sofronzz/sekar-ui
```

No Tailwind setup is required. React 18+ and React DOM 18+ are peer
dependencies.

## Table of contents

- [Features](#features)
- [Installation](#installation)
- [Quick start](#quick-start)
- [Components](#components)
- [DataTable example](#datatable-example)
- [Icons](#icons)
- [Theming](#theming)
- [Tailwind preset](#tailwind-preset)
- [Next.js](#nextjs)
- [Laravel adapter](#laravel-adapter)
- [Visual language](#visual-language)
- [Repository structure](#repository-structure)
- [Development](#development)
- [Documentation](#documentation)
- [License](#license)

## Features

- **Single package, zero setup** — `import "@sofronzz/sekar-ui/styles.css"` gives
  you bundled fonts, design tokens, base styles, panel surfaces, and compiled
  component utilities.
- **Complete admin kit** — buttons, forms, data table, charts, dialogs, sheets,
  dropdowns, tabs, timeline, toast, and more.
- **Custom icon set** — 50+ hand-tuned SVG icons plus the `SekarLogo`, no
  external icon dependency.
- **Themeable** — override `--k-*` CSS variables or pass a theme object to
  `SekarProvider` (fonts, accent, surfaces, radius, shadow).
- **Accessible** — semantic markup, ARIA labels, keyboard navigation, and
  visible focus states.
- **App Router ready** — the package entry has `"use client"` for Next.js.

## Installation

```sh
# bun
bun add @sofronzz/sekar-ui

# npm
npm install @sofronzz/sekar-ui

# pnpm
pnpm add @sofronzz/sekar-ui
```

Peer dependencies:

```sh
bun add react react-dom
```

## Quick start

Import the stylesheet once at your app entry, then import components and icons
from the same package.

```tsx
// main.tsx / layout.tsx
import "@sofronzz/sekar-ui/styles.css";
```

```tsx
import { Badge, Button, Card, CardContent, MetricCard, Plus, Wallet } from "@sofronzz/sekar-ui";

export function DashboardHeader() {
  return (
    <Card>
      <CardContent className="flex flex-col gap-4">
        <MetricCard
          label="Revenue"
          value="Rp 125.400.000"
          trend="+12.5%"
          icon={<Wallet className="h-4 w-4" />}
        />
        <div className="flex items-center gap-2">
          <Badge variant="success" size="sm">Active</Badge>
          <Button>
            <Plus className="h-4 w-4" />
            Add data
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
```

Package exports:

| Import | What you get |
| --- | --- |
| `@sofronzz/sekar-ui` | All components, icons, `cn`, `SekarProvider`, `themeToCssVars`, types |
| `@sofronzz/sekar-ui/styles.css` | Fonts + tokens + base + surfaces + compiled utilities |
| `@sofronzz/sekar-ui/tailwind-preset` | Tailwind preset for apps extending Tailwind |

## Components

Every component accepts `className` and spreads standard HTML attributes.

### Primitives & forms

| Component | Notes |
| --- | --- |
| `Button` | `variant`: `primary`, `secondary`, `outline`, `ghost`, `danger`; `size`: `sm`, `md`, `lg`, `icon` |
| `Badge` | `variant`: `neutral`, `accent`, `success`, `warning`, `error`, `info`, `pending`; `size`: `sm`, `md` |
| `Input`, `Textarea`, `Label` | Standard form controls styled with Sekar tokens |
| `SearchField` | Search input with icon and optional shortcut hint |
| `Select`, `Combobox` | Radix select and searchable keyboard-navigable combobox |
| `DateInput`, `TimeInput` | Custom calendar (`yyyy-mm-dd`) and `HH:mm` picker |
| `Checkbox`, `Switch`, `ToggleButton` | Selection controls with disabled/indeterminate states |
| `Progress`, `Separator`, `Spinner`, `Skeleton` | Feedback and layout primitives |
| `Grid`, `GridItem` | Responsive 12-column grid (`cols`, `sm/md/lg/xl`, `gap`, `span`) |

### Data display & layout

| Component | Notes |
| --- | --- |
| `DataTable` | Sorting, search, column filters, selection, pagination, sticky header, loading and empty states |
| `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` | Panel container |
| `MetricCard` | KPI tile with label, value, trend, and icon |
| `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` | Accessible tabs |
| `Timeline`, `TimelineItem` | Vertical timeline with `default`, `success`, `warning`, `danger` tones |
| `DescriptionList`, `DescriptionItem` | Key/value pairs |
| `Pagination`, `NavigationItem` | Pagination and sidebar navigation |
| `ContentState` | Built-in `loading`, `empty`, `error` states |

### Overlays & feedback

| Component | Notes |
| --- | --- |
| `Dialog`, `Sheet` | Modal and side panel with trigger/title/description/footer parts |
| `DropdownMenu` | Radix dropdown with labels, separators, items, shortcuts |
| `Tooltip` | Requires `TooltipProvider` at app root |
| `ToastProvider`, `useToast` | Toast notifications; wrap app or feature root |
| `FeedbackBanner`, `InformationAlert` | Inline banners and alerts |
| `Progress`, `Skeleton`, `Spinner` | Loading and progress feedback |

### Charts

`AreaChart`, `LineChart`, `BarChart`, `HorizontalBarChart`, `StackedBarChart`,
`DonutChart`, `Sparkline` — lightweight SVG/HTML charts with hover tooltips,
plus `CHART_PALETTE` and exported prop types.

## DataTable example

```tsx
import { DataTable, type DataTableColumn } from "@sofronzz/sekar-ui";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: "active" | "invited";
}

const columns: DataTableColumn<User>[] = [
  { key: "name", header: "Name", accessor: (u) => u.name },
  { key: "email", header: "Email", accessor: (u) => u.email },
  { key: "role", header: "Role", accessor: (u) => u.role },
  { key: "status", header: "Status", accessor: (u) => u.status },
];

export function UsersTable({ users }: { users: User[] }) {
  return (
    <DataTable
      columns={columns}
      data={users}
      rowKey={(u) => u.id}
      searchable
      selectable
      pageSize={10}
      filters={[{ key: "status", label: "Status" }]}
      onSelectionChange={(rows) => console.log(rows)}
    />
  );
}
```

`DataTable` also supports `defaultSort`, `pageSizeOptions`, `toolbarActions`,
`onRowClick`, `stickyHeader` with `maxHeight`, `loading`, `emptyState`, and
localized `labels`.

## Icons

All icons are custom SVG (24×24, stroke 2, `currentColor`) and exported from the
same package:

```tsx
import { Calendar, Download, Plus, Search, SekarLogo, Trash } from "@sofronzz/sekar-ui";

<Button size="icon" aria-label="Add">
  <Plus className="h-4 w-4" />
</Button>
```

Includes navigation, actions, status, and commerce icons such as
`LayoutDashboard`, `ArrowLeftRight`, `Users`, `Package`, `BarChart3`,
`Settings`, `Wallet`, `CreditCard`, `Receipt`, `TrendingUp`, `Search`, `Plus`,
`Download`, `Upload`, `Trash`, `Edit`, `Filter`, `Bell`, `Mail`, `Lock`,
`Sparkles`, and many more.

## Theming

Sekar is light-only by default, but colors, fonts, radius, and shadow can be
customized by any consumer.

### CSS variables

Override tokens after importing the stylesheet:

```css
@import "@sofronzz/sekar-ui/styles.css";

:root {
  --k-font-display: "Inter", sans-serif;
  --k-font-sans: "Inter Variable", sans-serif;
  --k-color-accent: #2563eb;
  --k-color-accent-strong: #3b82f6;
  --k-color-accent-alt: #1d4ed8;
  --k-color-accent-soft: #dbeafe;
  --k-color-accent-text: #ffffff;
  --k-radius-md: 12px;
}
```

Load any custom font yourself (Google Fonts or self-hosted). When you override
`--k-font-display` / `--k-font-sans`, the bundled Sekar fonts are no longer
downloaded.

### `SekarProvider`

For runtime theming in React, wrap your app (or a subtree):

```tsx
import "@sofronzz/sekar-ui/styles.css";
import { SekarProvider } from "@sofronzz/sekar-ui";

export function Root() {
  return (
    <SekarProvider
      theme={{
        fontDisplay: '"Inter", sans-serif',
        fontBody: '"Inter Variable", sans-serif',
        accent: "#2563eb",
        accentStrong: "#3b82f6",
        accentAlt: "#1d4ed8",
        accentSoft: "#dbeafe",
        radius: 12,
      }}
    >
      <App />
    </SekarProvider>
  );
}
```

Supported keys: `fontDisplay`, `fontBody`, `fontMono`, `accent`,
`accentStrong`, `accentAlt`, `accentSoft`, `accentText`, `background`,
`surface`, `surfaceAlt`, `surfaceInset`, `text`, `textMuted`, `border`,
`borderStrong`, `shadow`, `radius`.

`themeToCssVars(theme)` is exported if you need the CSS variable map directly.

## Tailwind preset

Consumers who want to extend Tailwind with Sekar tokens can use the preset:

```js
// tailwind.config.js
import preset from "@sofronzz/sekar-ui/tailwind-preset";

export default {
  presets: [preset],
  content: [
    "./src/**/*.{ts,tsx}",
    "./node_modules/@sofronzz/sekar-ui/dist/**/*.js",
  ],
};
```

You can still import `@sofronzz/sekar-ui/styles.css` for tokens, fonts, and base
styles.

## Next.js

The package entry starts with `"use client"`, so components can be imported
directly from client components or pages. In the App Router, import the CSS in
`app/layout.tsx`:

```tsx
import "@sofronzz/sekar-ui/styles.css";
```

## Laravel adapter

A separate Composer package in [`laravel/`](laravel) provides Blade anonymous
components (`<x-k::button>`, `<x-k::badge>`, `<x-k::alert>`, …) with the same
tokens, panel surfaces, and visual language. See
[`laravel/README.md`](laravel/README.md) and
[`docs/laravel.md`](docs/laravel.md).

## Visual language

| Aspect | Value |
| --- | --- |
| Background | `#FFF8EC` (cream) |
| Text / border | `#1B1530` (ink) |
| Primary accent | `#7C4DFF` (grape) |
| Radius | `10px` everywhere |
| Shadow | hard offset pop shadows (no blur) |
| Fonts | Fredoka (display) · Plus Jakarta Sans (body) |
| Theme | light only, single accent |

Design rules enforced across the library:

1. Never hardcode colors, radii, or shadows — use tokens or preset utilities
   (`bg-surface`, `border-border`, `shadow-pop-md`, …).
2. Surfaces use `.k-panel` / `.k-panel-alt` / `.k-panel-inset`; no glass, blur,
   or translucent gradients.
3. One accent (`--k-color-accent*`).
4. Radius is 10px everywhere.

Token source of truth: `packages/tokens/src/core.tokens.json`. See
[`docs/design-tokens.md`](docs/design-tokens.md).

## Repository structure

```
sekar-ui/
├── packages/
│   ├── ui/       @sofronzz/sekar-ui — public package (bundle, styles.css, fonts, preset)
│   ├── tokens/   @sekar/tokens      — design tokens → CSS vars + TS + Tailwind preset
│   ├── surface/  @sekar/surface     — base styles, panels, dot/float effects
│   ├── react/    @sekar/react       — React component source
│   └── icons/    @sekar/icons       — custom SVG icon set
├── laravel/      Blade adapter (Composer package `sekar/laravel`)
├── docs/         Guides, tokens, components, Laravel, roadmap
└── scripts/      Token → Laravel CSS sync
```

Only `@sofronzz/sekar-ui` is published to npm. The internal `@sekar/*` packages
are private and form the source consumed by the `@sofronzz/sekar-ui` bundle.
The preview/documentation website lives in a separate repository so this repo
stays focused on the package.

## Development

Requirements: [Bun](https://bun.sh) ≥ 1.4 and Node ≥ 20.

```sh
bun install
bun run build:ui     # build tokens + @sofronzz/sekar-ui (dist JS + styles.css + fonts)
bun run build        # build tokens + sync Laravel CSS + build @sofronzz/sekar-ui
bun run typecheck    # TypeScript check (@sekar/react + @sofronzz/sekar-ui)
bun run test         # Bun tests
bun run tokens:build # regenerate design tokens
bun run laravel:sync # copy tokens + surface CSS into laravel/resources/css
```

Inspect the publishable tarball:

```sh
cd packages/ui && npm pack --dry-run
```

Publish (requires npm auth + OTP or a granular token with bypass 2FA):

```sh
cd packages/ui
npm publish --access public --otp=123456
```

## Documentation

- [`packages/ui/README.md`](packages/ui/README.md) — package usage & theming
- [`docs/getting-started.md`](docs/getting-started.md)
- [`docs/design-tokens.md`](docs/design-tokens.md)
- [`docs/components.md`](docs/components.md)
- [`docs/laravel.md`](docs/laravel.md)
- [`docs/ROADMAP.md`](docs/ROADMAP.md)
- [`CONTRIBUTING.md`](CONTRIBUTING.md)
- [`CHANGELOG.md`](CHANGELOG.md)

## License

[MIT](LICENSE) © Sekar Authors
