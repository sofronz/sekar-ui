# Contributing to Sekar

Thanks for helping improve Sekar! This repository is a Bun workspace focused on
the publishable `@sofronzz/sekar-ui` package (plus internal source packages and a
Laravel Blade adapter). The preview/docs website lives in a separate repo.

## Setup

```sh
bun install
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
  components. Use existing tokens/utilities or add a token to
  `packages/tokens/src/core.tokens.json` and run `bun run tokens:build`.
- **Keep the visual language.** Light only, single purple accent, radius 10px,
  hard pop shadows. Avoid glass/blur/translucent gradients.
- **Component pattern.** New React components live in
  `packages/react/src/components/<name>/`, are exported from
  `packages/react/src/index.ts` (and therefore re-exported by `@sofronzz/sekar-ui`).
- **Public API surface.** `@sofronzz/sekar-ui` re-exports `@sekar/react`, `@sekar/icons`,
  and `SekarProvider`. Add any new public utility to `packages/ui/src/index.ts`.
- **Laravel parity.** If you change tokens or surface CSS, run
  `bun run laravel:sync`. New Blade components go in
  `laravel/resources/views/components/` with matching styles in
  `laravel/resources/css/sekar.css`.
- **Tests.** Add or update tests for component logic, provider theming, or
  build output when relevant (`bun run test`).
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
- [ ] New component is exported and documented in `docs/components.md`
- [ ] Laravel CSS synced if tokens/surface changed
