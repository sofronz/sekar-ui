/**
 * Sekar token generator (v2 — Pixel Vector RPG).
 *
 * Membaca `src/core.tokens.json` (source of truth) lalu menghasilkan:
 *   dist/base.css, dist/themes/*.css, dist/tokens.css (gabungan)
 *   dist/index.js + dist/index.d.ts (typed token map)
 *   dist/tailwind-preset.js
 *
 * Palet `color.base` = tema default (dark). `color.light` di-emit ke
 * `[data-theme="light"]`, `color.highContrast` ke `[data-contrast="high"]`.
 *
 * Jalankan: node packages/tokens/scripts/build.mjs
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const dist = resolve(root, "dist");
mkdirSync(resolve(dist, "themes"), { recursive: true });

const tokens = JSON.parse(readFileSync(resolve(root, "src/core.tokens.json"), "utf8"));

/** camelCase -> kebab-case (sizeXs -> size-xs). */
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

/** Grup token non-warna yang selalu ada di :root. */
const NON_COLOR_GROUPS = [
  "radius",
  "space",
  "font",
  "fontSize",
  "fontWeight",
  "lineHeight",
  "letterSpacing",
  "z",
  "elevation",
  "pop",
  "gradient",
];

/** Render deklarasi CSS untuk grup token non-warna. */
function nonColorDecls() {
  return NON_COLOR_GROUPS.flatMap((group) =>
    Object.entries(tokens[group]).map(([k, v]) => `  --k-${kebab(group)}-${kebab(k)}: ${v};`),
  ).join("\n");
}

/** Render deklarasi CSS untuk satu palet warna. */
function colorDecls(palette) {
  return Object.entries(palette)
    .map(([k, v]) => `  --k-color-${kebab(k)}: ${v};`)
    .join("\n");
}

const baseCss = `/* Sekar tokens (light, single theme) — generated, jangan edit manual */
:root {
  color-scheme: light;
${nonColorDecls()}
${colorDecls(tokens.color.base)}
}
`;

const tokensCss = baseCss;

writeFileSync(resolve(dist, "base.css"), baseCss);
writeFileSync(resolve(dist, "tokens.css"), tokensCss);

// --- Typed map (index.js + index.d.ts) ---
/** Bangun map grup -> daftar key untuk typed map. */
const groupKeys = {};
for (const group of NON_COLOR_GROUPS) groupKeys[group] = Object.keys(tokens[group]);
groupKeys.color = Object.keys(tokens.color.base);

const kObject = {};
for (const [group, keys] of Object.entries(groupKeys)) {
  kObject[group] = Object.fromEntries(
    keys.map((key) => [key, `var(--k-${kebab(group)}-${kebab(key)})`]),
  );
}

writeFileSync(
  resolve(dist, "index.js"),
  `/* Sekar typed token map — generated */\nexport const k = ${JSON.stringify(kObject, null, 2)};\n`,
);

const dtsGroups = Object.entries(groupKeys)
  .map(
    ([group, keys]) =>
      `  ${group}: {\n${keys.map((key) => `    ${key}: string;`).join("\n")}\n  };`,
  )
  .join("\n");

writeFileSync(
  resolve(dist, "index.d.ts"),
  `/* Sekar typed token map — generated */\nexport declare const k: {\n${dtsGroups}\n};\n`,
);

// --- Tailwind preset ---
const v = (name) => `var(${name})`;
const c = (key) => v(`--k-color-${kebab(key)}`);
const scale = (group, map) =>
  Object.fromEntries(
    Object.entries(map).map(([key, tokenKey]) => [
      key,
      v(`--k-${kebab(group)}-${kebab(tokenKey)}`),
    ]),
  );

const fontSize = Object.fromEntries(
  Object.entries(tokens.fontSize).map(([key, size]) => [
    key,
    [size, { lineHeight: tokens.lineHeight[key] ?? "1.5" }],
  ]),
);

const preset = {
  content: [],
  theme: {
    extend: {
      colors: {
        bg: { DEFAULT: c("bg"), alt: c("bgAlt") },
        surface: {
          DEFAULT: c("surface"),
          alt: c("surfaceAlt"),
          inset: c("surfaceInset"),
        },
        border: {
          DEFAULT: c("border"),
          strong: c("borderStrong"),
          subtle: c("borderSubtle"),
        },
        content: {
          DEFAULT: c("text"),
          muted: c("textMuted"),
        },
        accent: {
          DEFAULT: c("accent"),
          strong: c("accentStrong"),
          alt: c("accentAlt"),
          soft: c("accentSoft"),
          hover: c("accentHover"),
          fg: c("accentText"),
        },
        lav: c("lav"),
        pink: c("pink"),
        gold: c("gold"),
        star: c("star"),
        success: c("success"),
        "success-soft": c("successSoft"),
        "success-text": c("successText"),
        warning: c("warning"),
        "warning-soft": c("warningSoft"),
        "warning-text": c("warningText"),
        danger: c("danger"),
        "danger-soft": c("dangerSoft"),
        "danger-text": c("dangerText"),
        error: c("error"),
        "error-soft": c("errorSoft"),
        "error-text": c("errorText"),
        info: c("info"),
        "info-soft": c("infoSoft"),
        "info-text": c("infoText"),
        ring: c("ring"),
        backdrop: c("overlayBackdrop"),
        switch: {
          on: c("switchOnBg"),
          off: c("switchOffBg"),
          thumb: c("switchThumb"),
        },
      },
      borderRadius: {
        xs: v("--k-radius-xs"),
        sm: v("--k-radius-sm"),
        md: v("--k-radius-md"),
        lg: v("--k-radius-lg"),
        xl: v("--k-radius-xl"),
        "2xl": v("--k-radius-2xl"),
        "3xl": v("--k-radius-3xl"),
        full: v("--k-radius-full"),
      },
      boxShadow: {
        ...scale("elevation", { e1: "1", e2: "2", e3: "3", e4: "4", panel: "panel" }),
        "pop-sm": v("--k-pop-sm"),
        "pop-md": v("--k-pop-md"),
        "pop-lg": v("--k-pop-lg"),
        "pop-xl": v("--k-pop-xl"),
        "pop-xxl": v("--k-pop-xxl"),
      },
      fontFamily: {
        sans: v("--k-font-sans"),
        display: v("--k-font-display"),
        pixel: v("--k-font-pixel"),
        metric: v("--k-font-metric"),
        mono: v("--k-font-mono"),
      },
      fontSize,
      fontWeight: scale("fontWeight", {
        regular: "regular",
        medium: "medium",
        semibold: "semibold",
        bold: "bold",
      }),
      letterSpacing: {
        tight: v("--k-letter-spacing-tight"),
        normal: v("--k-letter-spacing-normal"),
        wide: v("--k-letter-spacing-wide"),
        wider: v("--k-letter-spacing-wider"),
      },
      backgroundImage: {
        "gradient-accent": v("--k-gradient-accent"),
        "gradient-accent-soft": v("--k-gradient-accent-soft"),
      },
    },
  },
};

writeFileSync(
  resolve(dist, "tailwind-preset.js"),
  `/* Sekar Tailwind preset — generated */\n/** @type {import('tailwindcss').Config} */\nconst preset = ${JSON.stringify(
    preset,
    null,
    2,
  )};\n\nexport default preset;\n`,
);

console.log("Sekar tokens generated →", dist);
