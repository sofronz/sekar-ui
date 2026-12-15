# Design Tokens

Source of truth: `packages/tokens/src/core.tokens.json`.

Run `bun run tokens:build` after editing. Outputs:

| File | Purpose |
| --- | --- |
| `packages/tokens/dist/tokens.css` | CSS variables `--k-*` |
| `packages/tokens/dist/base.css` | Base reset + typography |
| `packages/tokens/dist/index.js` | Typed JS token map |
| `packages/tokens/dist/index.d.ts` | TypeScript types |
| `packages/tokens/dist/tailwind-preset.js` | Tailwind preset (also copied to `@sofronzz/sekar-ui/tailwind-preset`) |

The `@sofronzz/sekar-ui/styles.css` bundle inlines tokens, base, and surface CSS along
with the bundled fonts and compiled component utilities. Consumers do not need
Tailwind unless they want to extend it themselves.

## Token groups

- `color` — light-only palette (cream background, ink text/border, purple
  accent, surface/panel colors, status tones)
- `radius` — all 10px (including `full`)
- `space` — spacing scale
- `font`, `fontSize`, `fontWeight`, `lineHeight`, `letterSpacing` — typography
  (Fredoka display, Plus Jakarta Sans body)
- `pop` / `elevation` — hard offset shadows (`--k-pop-sm` … `--k-pop-xxl`)
- `z` — z-index scale
- `gradient` — accent/background gradients

## Color highlights

| Token | Value |
| --- | --- |
| `--k-color-bg` | `#FFF8EC` |
| `--k-color-surface` | `#FFFFFF` |
| `--k-color-surface-alt` | `#F3EEFF` |
| `--k-color-text` | `#1B1530` |
| `--k-color-accent` | `#7C4DFF` |
| `--k-color-accent-strong` | `#9469FF` |
| `--k-color-danger` | `#FF4D6D` |
| `--k-color-success` | `#2FD18A` |
| `--k-color-warning` | `#FFCB1F` |

## Surface classes

- `.k-panel` — primary white panel with `pop-md` shadow
- `.k-panel-alt` — lavender panel
- `.k-panel-inset` — inset area without shadow
- `.k-panel-glow` — elevated shadow variant
- `.k-prose` / `.k-editor-content` — rich text content styling (headings, lists, quote, code, images, tables)
- `.k-editor-quill`, `.k-editor-tinymce`, `.k-editor-summernote` — wrapper utilities for third-party editors

## Styling rules

1. Use tokens/utilities from the Tailwind preset — no hardcoded colors/shadows.
2. Use `.k-panel*` for surfaces; no glass/blur/translucent gradients.
3. One accent only (`--k-color-accent*`).
4. Radius is 10px everywhere.
5. Light theme only (no dark mode / alternate accent themes in v1).

## Consumer customization

Developers can override any `--k-*` variable in CSS or via `SekarProvider`
(including fonts, accent, surfaces, radius, shadow). See
[`packages/ui/README.md`](../packages/ui/README.md#theming).

