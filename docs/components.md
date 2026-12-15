# Components

All React components are exported from `@sofronzz/sekar-ui` (sourced from the internal
`@sekar/react` package) and share the same tokens and compiled styles.

```tsx
import "@sofronzz/sekar-ui/styles.css";
import { Button, DataTable, Plus } from "@sofronzz/sekar-ui";
```

## Primitives & inputs

- `Button` — `variant`: `primary`, `secondary`, `outline`, `ghost`, `danger`; `size`: `sm`, `md`, `lg`, `icon`
- `Badge` — `variant`: `success`, `warning`, `error`, `info`, `pending`, `accent`, `neutral`; `size`: `sm`, `md`
- `Input`, `Textarea`, `Label`
- `SearchField` — icon + optional `shortcut`
- `Select` (`SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`) — Radix-based
- `Combobox` — searchable select with keyboard navigation
- `DateInput` — custom calendar, ISO `yyyy-mm-dd` value, auto-flips when near viewport edge
- `TimeInput` — `HH:mm` picker
- `Checkbox` — checked / indeterminate / disabled
- `Switch`, `ToggleButton` / `Toggle`
- `Progress`, `Separator`, `Spinner`, `Skeleton`
- `FileUpload` — file upload dropzone + file list (`value`, `onChange(files)`, `accept`, `multiple`, `maxSizeMb`, `maxFiles`, `disabled`, `messages`)
- `RichTextEditor` — dependency-free rich text editor (`value`, `onChange(html)`, `placeholder`, `readOnly`, `disabled`, `minHeight`); content styling via `.k-prose`/`.k-editor-content` and adapters for Quill/TinyMCE/Summernote
- `Grid` & `GridItem` — responsive 12-column grid (`cols`, `sm/md/lg/xl`, `gap`, `span`)

## Data display

- `DataTable` — client-side sorting, global search, column filters
  (manual options, auto-derived options, custom `match`), row selection +
  bulk actions (`toolbarActions`), pagination + page size selector, sticky
  header (`maxHeight`), row click, loading skeleton, empty state, localized
  labels via `labels`. Supports `pageSizeOptions`, `defaultSort`, `rowKey`.
- `MetricCard`, `Card` (+ `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`)
- `Pagination`, `NavigationItem`
- `Tabs` (`TabsList`, `TabsTrigger`, `TabsContent`) — keyboard accessible
- `DescriptionList` & `DescriptionItem`
- `Timeline` & `TimelineItem` — tones: `default`, `success`, `warning`, `danger`
- `ContentState` — `loading`, `empty`, `error`

## Charts

`AreaChart`, `LineChart`, `BarChart`, `HorizontalBarChart`, `StackedBarChart`,
`DonutChart`, `Sparkline`, `CHART_PALETTE` — lightweight SVG/HTML charts with
hover tooltips and guide lines.

## Feedback & overlays

- `FeedbackBanner`, `InformationAlert`
- `Dialog` (`DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter`)
- `Sheet` (`SheetTrigger`, `SheetContent`, `SheetHeader`, `SheetTitle`, `SheetDescription`, `SheetFooter`)
- `DropdownMenu` (`DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuLabel`, `DropdownMenuSeparator`, `DropdownMenuShortcut`)
- `Tooltip` (`TooltipProvider`, `TooltipTrigger`, `TooltipContent`)
- `ToastProvider` + `useToast()`

> Overlay components require the relevant provider at the app root
> (`ToastProvider`, `TooltipProvider`) and must be used inside a client
> component (`"use client"` is set on the `@sofronzz/sekar-ui` entry).

## Icons

`@sofronzz/sekar-ui` also re-exports the custom SVG icons (24×24, stroke 2,
`currentColor`) plus `SekarLogo` from the internal `@sekar/icons` package.

## Utilities

- `cn` — class name merger (clsx + tailwind-merge)
- `SekarProvider`, `themeToCssVars`, `SekarTheme` — runtime theming
- `./tailwind-preset` — Tailwind preset for consumers extending Tailwind

## Adding a component

1. Create `packages/react/src/components/<name>/<name>.tsx` with typed props and JSDoc.
2. Export it from `packages/react/src/index.ts` (this is re-exported by `@sofronzz/sekar-ui`).
3. Document it in `docs/components.md`.
4. Run `bun run typecheck`, `bun run test`, `bun run build`.
