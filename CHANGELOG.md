# Changelog

All notable changes to Sekar are documented here.

## [1.0.0] — 2026-12-14

Initial open-source preview release.

### Added

- **Design tokens** (`@sekar/tokens`): light-only cream + ink palette, single
  purple accent, 10px radius, hard pop shadows, Fredoka + Plus Jakarta Sans.
- **Surface package** (`@sekar/surface`): base reset/typography, panel surfaces
  (`.k-panel`, `.k-panel-alt`, `.k-panel-inset`), dot/float effects.
- **React components** (`@sekar/react`): Button, Badge, Input, Textarea,
  Label, SearchField, Select, Combobox, DateInput, TimeInput, Checkbox,
  Switch, ToggleButton, Card, MetricCard, DataTable (sorting, search, filters,
  selection, pagination, sticky header, loading), Tabs, Timeline,
  DescriptionList, Progress, Pagination, NavigationItem, Spinner, Skeleton,
  Separator, Grid, Dialog, Sheet, DropdownMenu, Tooltip, Toast,
  FeedbackBanner, InformationAlert, ContentState, and chart components.
- **Icon set** (`@sekar/icons`): custom SVG icons including the Sekar logo.
- **Preview app**: Dashboard, Transactions (+detail), Users (+detail),
  Products (+detail), Analytics, Settings, Components gallery with usage
  snippets, Pages examples (auth/error/coming soon), Mail Templates, and Icons.
- **Routing & performance**: React Router hash routing with deep links and
  route-level lazy loading; vendor chunks split.
- **i18n**: Indonesian / English language switching for preview UI.
- **Laravel adapter**: Blade anonymous components, publishable CSS
  (tokens/surface/components), CSS sync script.
- **Tests**: Bun + happy-dom smoke tests for routing and dataset integrity.
- **Docs**: README, getting started, tokens, components, Laravel guide,
  roadmap, contributing, changelog, and CI workflow.

### Changed

- Rebranded from Karina to Sekar v1 (`@sekar/*` package scope).
- Reworked visual language to cream + ink v1 with 10px radii and pop shadows.

### Removed

- Legacy glass package, old docs, Kitchen Sink page, and unused user-list page.
