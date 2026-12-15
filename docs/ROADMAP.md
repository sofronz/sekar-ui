# Sekar v1 — Roadmap

## Done

- [x] Sekar v1 branding, package scope `@sekar/*`, version 1.0.0
- [x] Design tokens (light only, cream + ink, single purple accent, 10px radius, pop shadows)
- [x] Surface package (base, panels, effects)
- [x] React component library + custom icon set (incl. Sekar logo)
- [x] Single public package `@sofronzz/sekar-ui` (components + icons + tokens + bundled fonts + compiled CSS + Tailwind preset)
- [x] Runtime theming via `SekarProvider` and CSS variable overrides (incl. fonts)
- [x] Laravel Blade adapter with token/surface sync
- [x] Package-first repo: preview/docs site split into a separate repo/folder
- [x] Bun tests + CI workflow

## Next

- [ ] Publish `@sofronzz/sekar-ui` to npm (and set up release automation)
- [ ] Docs/preview website (separate repo) consuming the published `@sofronzz/sekar-ui`
- [ ] Library-level localization (DateInput month/day names, Combobox defaults)
- [ ] Expanded test coverage: component unit tests, E2E, visual regression
- [ ] Laravel parity for interactive components (dialog, dropdown, tabs via Alpine)
- [ ] Publish `sekar/laravel` on Packagist
- [ ] Dark mode / alternate accents (currently out of scope for v1)
