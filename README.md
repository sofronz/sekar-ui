# Sekar UI

**Sekar** is an opinionated admin dashboard design system built around a
cream + ink palette, a single purple accent, 10px radii, and hard "pop" shadows.
This repository is **package-first**: it ships one public npm package,
[`@sofronzz/sekar-ui`](packages/ui), containing every React component, the custom icon
set, design tokens, bundled fonts, and compiled CSS. A separate Laravel Blade
adapter lives in [`laravel/`](laravel).

```sh
bun add @sofronzz/sekar-ui
# or npm install @sofronzz/sekar-ui / pnpm add @sofronzz/sekar-ui
```

## Install & use

```tsx
import "@sofronzz/sekar-ui/styles.css";
import { Button, Badge, Card, CardContent, MetricCard, Wallet } from "@sofronzz/sekar-ui";

export function Example() {
  return (
    <Card>
      <CardContent>
        <MetricCard
          label="Revenue"
          value="Rp 125.400.000"
          icon={<Wallet className="h-4 w-4" />}
        />
        <Badge variant="success" size="sm">Active</Badge>
        <Button>Save</Button>
      </CardContent>
    </Card>
  );
}
```

`@sofronzz/sekar-ui/styles.css` already bundles:

- Fredoka (display) + Plus Jakarta Sans (body) fonts
- design tokens (`--k-*` CSS variables)
- base styles, panel surfaces, and minimal reset
- compiled Tailwind utilities used by the components

No Tailwind setup is required.

See [`packages/ui/README.md`](packages/ui/README.md) for the full component
list, theming options (`SekarProvider` + CSS variables), and the Tailwind
preset.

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

## Repository structure

```
sekar-ui/
├── packages/
│   ├── ui/       @sofronzz/sekar-ui      — PUBLIC single package (components + icons + tokens + styles.css)
│   ├── tokens/   @sekar/tokens  — design tokens → CSS vars + TS + Tailwind preset (private)
│   ├── surface/  @sekar/surface — base styles, panels, dot/float effects (private)
│   ├── react/    @sekar/react   — React component source (private)
│   └── icons/    @sekar/icons   — custom SVG icon set (private)
├── laravel/       Blade adapter (Composer package `sekar/laravel`)
├── docs/          Guides, tokens, components, Laravel, roadmap
└── scripts/       Token → Laravel CSS sync
```

Only `@sofronzz/sekar-ui` is published to npm; the internal packages are private and
exist as the source of truth consumed by the bundle. The preview/docs website
lives in a **separate repository/folder** so this repo stays focused on the
package.

## Requirements

- [Bun](https://bun.sh) ≥ 1.4
- Node ≥ 20

## Development commands

```sh
bun install
bun run build:ui     # build tokens + @sofronzz/sekar-ui (dist JS + styles.css + fonts)
bun run build        # build tokens + sync Laravel CSS + build @sofronzz/sekar-ui
bun run typecheck    # TypeScript check (@sekar/react + @sofronzz/sekar-ui)
bun run test         # Bun tests (@sofronzz/sekar-ui provider tests)
bun run tokens:build # regenerate design tokens
bun run laravel:sync # copy tokens + surface CSS into laravel/resources/css
```

To inspect the publishable tarball:

```sh
cd packages/ui && npm pack --dry-run
```

## Design tokens & styling rules

Source of truth: `packages/tokens/src/core.tokens.json`. The build emits
`packages/tokens/dist/{tokens.css,base.css,index.js,d.ts,tailwind-preset.js}`.

1. **Never hardcode colors, radii, or shadows.** Use tokens or preset utilities
   (`bg-surface`, `border-border`, `shadow-pop-md`, …).
2. **Surfaces use `.k-panel` / `.k-panel-alt` / `.k-panel-inset`.** No glass,
   blur, or translucent gradients.
3. **One accent.** Interactive elements use `--k-color-accent*`.
4. **Radius is 10px everywhere.** No pill/rounded-full exceptions.
5. New components follow existing patterns in `packages/react/src/components/*`.

See [`docs/design-tokens.md`](docs/design-tokens.md) for token groups.

## Laravel adapter

The `laravel/` package exposes Blade anonymous components (`<x-k::button>`,
`<x-k::badge>`, `<x-k::alert>`, …) and publishes the same CSS tokens, surface,
and component styles. See [`laravel/README.md`](laravel/README.md) and
[`docs/laravel.md`](docs/laravel.md).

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
