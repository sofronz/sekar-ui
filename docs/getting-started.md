# Getting Started

## For consumers

Install the single public package:

```sh
bun add @sekar/ui
# or npm install @sekar/ui
```

Import the compiled CSS once at your app entry, then import components/icons
from the same package:

```tsx
import "@sekar/ui/styles.css";
import { Button, Card, CardContent, DataTable, Plus } from "@sekar/ui";
```

React 18+ / React DOM 18+ are peer dependencies. See
[`packages/ui/README.md`](../packages/ui/README.md) for theming, the Tailwind
preset, and the full component list.

## For contributors (this repo)

Requirements:

- [Bun](https://bun.sh) ≥ 1.4
- Node ≥ 20

```sh
bun install
bun run build
```

### Commands

| Command | Description |
| --- | --- |
| `bun run build:ui` | Build tokens + `@sekar/ui` (`dist` JS + `styles.css` + fonts) |
| `bun run build` | Build tokens, sync Laravel CSS, and build `@sekar/ui` |
| `bun run typecheck` | TypeScript check for `@sekar/react` and `@sekar/ui` |
| `bun run test` | Run Bun tests for `@sekar/ui` |
| `bun run tokens:build` | Regenerate tokens → `packages/tokens/dist` |
| `bun run laravel:sync` | Copy tokens + surface CSS into `laravel/resources/css` |

To inspect what will be published:

```sh
cd packages/ui && npm pack --dry-run
```

## Project structure

```
packages/ui        @sekar/ui      public package (bundle + styles.css + fonts)
packages/tokens    @sekar/tokens  design tokens → CSS vars, TS types, Tailwind preset
packages/surface   @sekar/surface base styles + panel surfaces + effects
packages/react     @sekar/react   React component source
packages/icons     @sekar/icons   custom SVG icon set
laravel            Laravel Blade adapter
scripts            sync scripts
docs               documentation
```

The **preview / documentation website** is intentionally kept in a separate
repository folder so this repo stays focused on the package.
