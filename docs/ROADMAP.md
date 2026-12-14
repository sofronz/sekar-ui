# Sekar v1 — Roadmap

## Done

- [x] Sekar v1 branding, package scope `@sekar/*`, version 1.0.0
- [x] Design tokens (light only, cream + ink, single purple accent, 10px radius, pop shadows)
- [x] Surface package (base, panels, effects) — glass package removed
- [x] React component library + custom icon set (incl. Sekar logo)
- [x] Full preview app: Dashboard, Transactions (+detail), Users (+detail),
      Products (+detail), Analytics, Settings
- [x] Components gallery with interactive previews + usage snippets
- [x] Pages examples (auth / error / coming soon) and Mail Templates
- [x] Indonesian / English i18n
- [x] URL routing with deep links + route-level code splitting
- [x] Smoke tests (routing + dataset integrity) and CI workflow
- [x] Laravel Blade adapter with token/surface sync
- [x] Open-source docs (README, guides, contributing, changelog)

## Next

- [ ] Server-side data layer: real API endpoints, loading/error states,
      server-side pagination/sort/filter for DataTable
- [ ] Auth flows wired to real backend (login, register, reset, verify)
- [ ] Library-level localization (DateInput month/day names, Combobox defaults)
- [ ] Expanded test coverage: component unit tests, E2E, visual regression
- [ ] Laravel parity for interactive components (dialog, dropdown, tabs via Alpine)
- [ ] Publish packages (`@sekar/tokens`, `surface`, `react`, `icons`, `sekar/laravel`)
- [ ] Clean path routing (`BrowserRouter`) option for deployed apps
