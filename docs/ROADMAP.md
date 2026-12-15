# Sekar v1 — Roadmap

## Done

- [x] Sekar v1 branding, package scope `@sekar/*`, version 1.0.0
- [x] Design tokens (light only, cream + ink, single purple accent, 10px radius, pop shadows)
- [x] Surface package (base, panels, effects)
- [x] React component library + custom icon set (incl. Sekar logo)
- [x] Single public package `@sofronzz/sekar-ui` (components + icons + tokens + bundled fonts + compiled CSS + Tailwind preset)
- [x] Runtime theming via `SekarProvider` and CSS variable overrides (incl. fonts)

- [x] Package-first repo: preview/docs site split into a separate repo/folder
- [x] Bun tests + CI workflow
- [x] Docs/preview website (separate repo) consuming the published `@sofronzz/sekar-ui` — live at [sofronz.github.io/sekar-docs](https://sofronz.github.io/sekar-docs/)

## Next

- [ ] Publish `@sofronzz/sekar-ui` to npm (and set up release automation)
- [ ] Library-level localization (DateInput month/day names, Combobox defaults)
- [ ] Expanded test coverage: component unit tests, E2E, visual regression

- [ ] Dark mode / alternate accents (currently out of scope for v1)
