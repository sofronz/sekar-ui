# Getting Started

## Requirements

- [Bun](https://bun.sh) ≥ 1.4
- Node ≥ 20

## Install & run

```sh
bun install
bun run dev
```

`bun run dev` builds the design tokens first, then starts the preview app with
Vite.

## Commands

| Command | Description |
| --- | --- |
| `bun run dev` | Build tokens and start the preview dev server |
| `bun run build` | Build tokens, sync Laravel CSS, and build the preview |
| `bun run typecheck` | TypeScript check for `@sekar/react` and the preview app |
| `bun run test` | Run Bun tests (routing smoke tests + dataset checks) |
| `bun run tokens:build` | Regenerate tokens → `packages/tokens/dist` |
| `bun run laravel:sync` | Copy tokens + surface CSS into `laravel/resources/css` |
| `bun run screenshots` | Regenerate README screenshots from the built preview (needs Google Chrome) |

## Preview routes

The preview uses `HashRouter` (deep-linkable and safe on static hosting):

```
#/                         Dashboard
#/transactions             Transactions list
#/transactions/:id         Transaction detail
#/users                    User management
#/users/:id                User detail
#/products                 Product management
#/products/:id             Product detail
#/analytics                Analytics
#/settings                 Settings
#/components               Component gallery
#/components/:id           Scroll to a component
#/pages                    Page examples gallery
#/pages/:id                Page example preview
#/mail                     Mail templates gallery
#/mail/:id                 Mail template preview
#/icons                    Icon catalog
```

## Project structure

```
packages/tokens    design tokens → CSS vars, TS types, Tailwind preset
packages/surface   base styles + panel surfaces + effects
packages/react     React component library
packages/icons     custom SVG icon set
apps/preview       Vite + React preview app (mock data, i18n, routing)
laravel            Laravel Blade adapter
scripts            sync scripts
docs               documentation
```

## Data & backend status

The preview app currently uses local mock datasets in
`apps/preview/src/data/*` and in-memory state for all actions. There is no API
yet; server-side integration is listed in the roadmap.
