# @sofronzz/sekar-ui

Single-package **Sekar v1** admin dashboard UI kit: React components, custom
icons, design tokens, bundled fonts, and compiled CSS.

📖 **Docs & live preview:** <https://sofronz.github.io/sekar-docs/>

## Install

```sh
bun add @sofronzz/sekar-ui
# or npm install @sofronzz/sekar-ui
```

React 18+ / React DOM 18+ are peer dependencies.

## Usage

```tsx
import "@sofronzz/sekar-ui/styles.css";
import { Button, Badge, DataTable, MetricCard, Wallet } from "@sofronzz/sekar-ui";

export function Example() {
  return (
    <div>
      <MetricCard label="Revenue" value="Rp 125.400.000" icon={<Wallet className="h-4 w-4" />} />
      <Button>Save</Button>
      <Badge variant="success" size="sm">Active</Badge>
    </div>
  );
}
```

`@sofronzz/sekar-ui/styles.css` already includes:

- Fredoka (display) + Plus Jakarta Sans (body) fonts
- design tokens (`--k-*` CSS variables)
- base styles + panel surfaces + effects
- compiled Tailwind utilities used by the components

No Tailwind setup is required.

## Theming

### Option 1 — CSS variables (works everywhere)

```css
@import "@sofronzz/sekar-ui/styles.css";

:root {
  --k-font-display: "Inter", sans-serif;
  --k-font-sans: "Inter Variable", sans-serif;
  --k-color-accent: #2563eb;
  --k-color-accent-strong: #3b82f6;
  --k-color-accent-alt: #1d4ed8;
  --k-color-accent-soft: #dbeafe;
  --k-color-accent-text: #ffffff;
  --k-radius-md: 12px;
}
```

Load your custom font separately (Google Fonts / self-host). When overridden,
the bundled Sekar fonts are not downloaded by the browser.

### Option 2 — `SekarProvider` (JSX config)

```tsx
import "@sofronzz/sekar-ui/styles.css";
import { SekarProvider } from "@sofronzz/sekar-ui";

<SekarProvider
  theme={{
    fontDisplay: '"Inter", sans-serif',
    fontBody: '"Inter Variable", sans-serif',
    accent: "#2563eb",
    accentStrong: "#3b82f6",
    accentAlt: "#1d4ed8",
    accentSoft: "#dbeafe",
    radius: 12,
  }}
>
  <App />
</SekarProvider>;
```

Available theme keys: `fontDisplay`, `fontBody`, `fontMono`, `accent`,
`accentStrong`, `accentAlt`, `accentSoft`, `accentText`, `accentHover`, `ring`,
`switchOnBg`, `switchOffBg`, `switchThumb`, `background`,
`surface`, `surfaceAlt`, `surfaceInset`, `text`, `textMuted`, `border`,
`borderStrong`, `shadow`, `radius`.

## Tailwind users

```js
// tailwind.config.js
import preset from "@sofronzz/sekar-ui/tailwind-preset";

export default {
  presets: [preset],
  content: [
    "./src/**/*.{ts,tsx}",
    "./node_modules/@sofronzz/sekar-ui/dist/**/*.js",
  ],
};
```

You can still import `@sofronzz/sekar-ui/styles.css` for tokens/base CSS.

## What's included

- Components: Button, Badge, Input, Textarea, Label, SearchField, Select,
  Combobox, DateInput, TimeInput, Checkbox, Switch, ToggleButton, Card,
  MetricCard, DataTable, Tabs, Timeline, DescriptionList, Progress,
  Pagination, NavigationItem, Spinner, Skeleton, Separator, Grid, Dialog,
  Sheet, DropdownMenu, Tooltip, Toast, Alert, Accordion, Collapsible,
  Carousel, CodeBlock, FileUpload, ContentState, charts
  (Area/Line/Bar/HorizontalBar/StackedBar/Donut/Sparkline)
- Icons: custom SVG set + `SekarLogo`
- Utilities: `cn`, `SekarProvider`, `themeToCssVars`, `createSekarTheme`, `deriveAccentTokens`
- Editor: `RichTextEditor`, `sanitizeRichText` + `.k-prose` / `.k-editor-content` styles (Quill/TinyMCE/Summernote compatible)

## Notes

- Passing only `accent` to `SekarProvider` automatically derives the accent palette
- Light theme, single accent, 10px radius, hard pop shadows are the default
  Sekar v1 visual language.
- `"use client"` is set on the package entry for Next.js app router.


## License

MIT © Sekar Authors
