# Sekar

**Sekar** is an opinionated admin dashboard design system built around a
cream + ink palette, a single purple accent, 10px radii, and hard "pop" shadows.
It ships design tokens, reusable React components, a custom icon set, a full
preview app, and a Laravel Blade adapter — all from one source of truth.

> **Status:** v1 preview / open-source ready. The preview app runs on local mock
> data (no backend yet). See [`docs/ROADMAP.md`](docs/ROADMAP.md).

## Visual language

| Aspect | Value |
| --- | --- |
| Background | `#FFF8EC` (cream) |
| Text / border | `#1B1530` (ink) |
| Primary accent | `#7C4DFF` (grape) |
| Radius | `10px` everywhere |
| Shadow | hard offset pop shadows (no blur) |
| Fonts | Fredoka (display) · Plus Jakarta Sans (body) |
| Theme | **light only**, single accent |

## Screenshots

![Dashboard](docs/screenshots/dashboard.png)

| Transactions | Transaction detail |
| --- | --- |
| ![Transactions](docs/screenshots/transactions.png) | ![Transaction detail](docs/screenshots/transaction-detail.png) |
| **Users** | **Products** |
| ![Users](docs/screenshots/users.png) | ![Products](docs/screenshots/products.png) |
| **Analytics** | **Components gallery** |
| ![Analytics](docs/screenshots/analytics.png) | ![Components](docs/screenshots/components.png) |
| **Mail templates** | |
| ![Mail template](docs/screenshots/mail-welcome.png) | |

Screenshots are generated from the built preview app via `bun run screenshots`
(requires Google Chrome installed).

## Repository structure

```
sekar-admin/
├── packages/
│   ├── tokens/   @sekar/tokens  — design tokens → CSS vars + TS + Tailwind preset
│   ├── surface/  @sekar/surface — base styles, panels, dot/float effects
│   ├── react/    @sekar/react   — React component library
│   └── icons/    @sekar/icons   — custom SVG icon set (no external icon deps)
├── apps/
│   └── preview/  Vite + React showcase (Dashboard, Components, Pages, Mail, Icons)
├── laravel/      Blade adapter (tokens + surface + Blade components)
├── docs/         Guides, tokens, components, Laravel, roadmap
└── scripts/      Token → Laravel CSS sync
```

## Requirements

- [Bun](https://bun.sh) ≥ 1.4
- Node ≥ 20

## Quick start

```sh
bun install
bun run dev          # build tokens + launch preview app
bun run build        # build tokens, sync Laravel CSS, build preview
bun run typecheck    # TypeScript check (react + preview)
bun run test         # Bun tests (smoke routing + dataset integrity)
bun run tokens:build # regenerate design tokens
bun run laravel:sync # copy tokens + surface CSS into laravel/resources/css
bun run screenshots  # regenerate README screenshots (needs built preview + Chrome)
```

## Preview app

The preview app uses **hash routing** so every screen is deep-linkable and
safe on static hosting:

- `#/` — Dashboard
- `#/transactions` · `#/transactions/:id` — Transactions list & detail
- `#/users` · `#/users/:id` — User management & detail
- `#/products` · `#/products/:id` — Product management & detail
- `#/analytics` — Analytics
- `#/settings` — Settings (profile, workspace, notifications, security, billing)
- `#/components` · `#/components/:id` — All component previews + usage snippets
- `#/pages` · `#/pages/:id` — Auth & error page examples
- `#/mail` · `#/mail/:id` — Mail templates
- `#/icons` — Icon catalog

The UI ships with **Indonesian / English** language switching, persisted in
`localStorage`.

## Using the React packages

```tsx
import { Button, Card, CardContent, CardHeader, CardTitle, DataTable } from "@sekar/react";
import { Plus, Wallet } from "@sekar/icons";

export function Example() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Revenue</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>
          <Plus className="h-4 w-4" /> Add data
        </Button>
      </CardContent>
    </Card>
  );
}
```

Every component preview in `#/components` includes a ready-to-copy usage snippet.

## Design tokens & styling rules

Source of truth: `packages/tokens/src/core.tokens.json`. The build emits
`packages/tokens/dist/{tokens.css,base.css,index.js,d.ts,tailwind-preset.js}`.

1. **Never hardcode colors, radii, or shadows.** Use tokens or preset utilities
   (`bg-surface`, `border-border`, `shadow-pop-md`, …).
2. **Surfaces use `.k-panel` / `.k-panel-alt` / `.k-panel-inset`.** No glass,
   blur, or translucent gradients.
3. **One accent.** Interactive elements use `--k-color-accent*`.
4. **Radius is 10px everywhere.** No pill/rounded-full exceptions.
5. New components follow existing patterns in `packages/react/src/components/*`
   and are registered in the preview Components gallery.

See [`docs/design-tokens.md`](docs/design-tokens.md) for token groups.

## Laravel adapter

The `laravel/` package exposes Blade anonymous components (`<x-k::button>`,
`<x-k::badge>`, `<x-k::alert>`, …) and publishes the same CSS tokens, surface,
and component styles. See [`laravel/README.md`](laravel/README.md) and
[`docs/laravel.md`](docs/laravel.md).

## Documentation

- [`docs/getting-started.md`](docs/getting-started.md)
- [`docs/design-tokens.md`](docs/design-tokens.md)
- [`docs/components.md`](docs/components.md)
- [`docs/laravel.md`](docs/laravel.md)
- [`docs/ROADMAP.md`](docs/ROADMAP.md)
- [`CONTRIBUTING.md`](CONTRIBUTING.md)
- [`CHANGELOG.md`](CHANGELOG.md)

## License

[MIT](LICENSE) © Sekar Authors
