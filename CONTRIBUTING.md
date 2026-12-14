# Contributing to Sekar

Thanks for helping improve Sekar! This repository is a Bun workspace with
design tokens, React packages, a preview app, and a Laravel Blade adapter.

## Setup

```sh
bun install
bun run dev
```

## Before opening a PR

Run all checks:

```sh
bun run typecheck
bun run test
bun run build
```

## Guidelines

- **Design tokens first.** Never hardcode colors, radii, or shadows in
  components or preview pages. Use existing tokens/utilities or add a token to
  `packages/tokens/src/core.tokens.json` and run `bun run tokens:build`.
- **Keep the visual language.** Light only, single purple accent, radius 10px,
  hard pop shadows. Avoid glass/blur/translucent gradients.
- **Component pattern.** New React components live in
  `packages/react/src/components/<name>/`, are exported from
  `packages/react/src/index.ts`, and get a preview demo + usage snippet in
  `apps/preview/src/views/components/{registry,usages}.tsx`.
- **i18n.** All new preview UI copy must go through `i18n.tsx` (`t()` keys) or
  use `Localized` objects (`{ id, en }`). Do not hardcode Indonesian/English
  strings in views.
- **Laravel parity.** If you change tokens or surface CSS, run
  `bun run laravel:sync`. New Blade components go in
  `laravel/resources/views/components/` with matching styles in
  `laravel/resources/css/sekar.css`.
- **Tests.** Add or update tests for routing, data integrity, or component
  logic when relevant (`bun run test`).
- **Accessibility.** Use semantic elements, labels/aria attributes, and visible
  focus states. Interactive controls should be keyboard reachable.

## Commit messages

Use conventional commits, e.g.:

```
feat: add data table row selection
fix: keep date picker inside viewport
docs: update Laravel installation guide
```

## Pull request checklist

- [ ] `bun run typecheck` passes
- [ ] `bun run test` passes
- [ ] `bun run build` passes
- [ ] New component/copy is documented in the preview Components gallery
- [ ] Laravel CSS synced if tokens/surface changed
