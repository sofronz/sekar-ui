/**
 * Karina token generator.
 *
 * Membaca `src/core.tokens.json` (source of truth) lalu menghasilkan:
 *   dist/base.css, dist/themes/*.css, dist/tokens.css (gabungan)
 *   dist/index.js + dist/index.d.ts (typed token map)
 *   dist/tailwind-preset.js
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
const NON_COLOR_GROUPS = ["blur", "radius", "space", "z", "elevation", "gradient", "glass", "font"];

/** Render deklarasi CSS untuk grup token non-warna. */
function nonColorDecls() {
  return NON_COLOR_GROUPS.flatMap((group) =>
    Object.entries(tokens[group]).map(([k, v]) => `  --k-${group}-${kebab(k)}: ${v};`),
  ).join("\n");
}

/** Render deklarasi CSS untuk satu palet warna. */
function colorDecls(palette) {
  return Object.entries(palette)
    .map(([k, v]) => `  --k-color-${kebab(k)}: ${v};`)
    .join("\n");
}

const baseCss = `/* Karina base tokens (light) — generated, jangan edit manual */
:root {
  color-scheme: light;
${nonColorDecls()}
${colorDecls(tokens.color.light)}
}
`;

const darkCss = `/* Karina dark theme — generated */
[data-theme="dark"] {
  color-scheme: dark;
${colorDecls(tokens.color.dark)}
}
`;

const highContrastCss = `/* Karina high-contrast theme — generated */
[data-contrast="high"] {
  color-scheme: light;
${colorDecls(tokens.color.highContrast)}
}
`;

const reduceTransparencyCss = `/* Karina reduced transparency / print — surface glass jadi opak */
@media (prefers-reduced-transparency: reduce) {
  :root {
    --k-color-surface-glass: var(--k-color-surface-solid);
    --k-color-surface-glass-strong: var(--k-color-surface-solid);
  }
}
[data-transparency="reduced"] {
  --k-color-surface-glass: var(--k-color-surface-solid);
  --k-color-surface-glass-strong: var(--k-color-surface-solid);
}
@media print {
  :root {
    --k-color-surface-glass: var(--k-color-surface-solid);
    --k-color-surface-glass-strong: var(--k-color-surface-solid);
  }
}
`;

const tokensCss = `/* Karina combined tokens — generated */
${baseCss}
${darkCss}
${highContrastCss}
${reduceTransparencyCss}
`;

writeFileSync(resolve(dist, "base.css"), baseCss);
writeFileSync(resolve(dist, "themes/dark.css"), darkCss);
writeFileSync(resolve(dist, "themes/high-contrast.css"), highContrastCss);
writeFileSync(resolve(dist, "themes/reduce-transparency.css"), reduceTransparencyCss);
writeFileSync(resolve(dist, "tokens.css"), tokensCss);

// --- Typed map (index.js + index.d.ts) ---
const colorKeys = Object.keys(tokens.color.light);
const groups = {};
for (const group of NON_COLOR_GROUPS) {
  groups[group] = Object.keys(tokens[group]);
}
groups.color = colorKeys;

const kObject = {};
for (const [group, keys] of Object.entries(groups)) {
  kObject[group] = Object.fromEntries(
    keys.map((key) => [key, `var(--k-${group}-${kebab(key)})`]),
  );
}

writeFileSync(
  resolve(dist, "index.js"),
  `/* Karina typed token map — generated */\nexport const k = ${JSON.stringify(kObject, null, 2)};\n`,
);

const dtsGroups = Object.entries(groups)
  .map(
    ([group, keys]) =>
      `  ${group}: {\n${keys.map((key) => `    ${key}: string;`).join("\n")}\n  };`,
  )
  .join("\n");

writeFileSync(
  resolve(dist, "index.d.ts"),
  `/* Karina typed token map — generated */\nexport declare const k: {\n${dtsGroups}\n};\n`,
);

// --- Tailwind preset ---
const tailwindPreset = `/* Karina Tailwind preset — generated */
/** @type {import('tailwindcss').Config} */
const preset = {
  content: [],
  theme: {
    extend: {
      colors: {
        bg: "var(--k-color-bg)",
        surface: {
          DEFAULT: "var(--k-color-surface)",
          solid: "var(--k-color-surface-solid)",
          glass: "var(--k-color-surface-glass)",
          "glass-strong": "var(--k-color-surface-glass-strong)",
        },
        border: {
          DEFAULT: "var(--k-color-border)",
          glass: "var(--k-color-border-glass)",
        },
        content: {
          DEFAULT: "var(--k-color-text)",
          muted: "var(--k-color-text-muted)",
        },
        accent: {
          DEFAULT: "var(--k-color-accent)",
          alt: "var(--k-color-accent-alt)",
          hover: "var(--k-color-accent-hover)",
          fg: "var(--k-color-accent-text)",
        },
        danger: "var(--k-color-danger)",
        success: "var(--k-color-success)",
        warning: "var(--k-color-warning)",
        ring: "var(--k-color-ring)",
        backdrop: "var(--k-color-overlay-backdrop)",
        blue: "var(--k-color-blue)",
        indigo: "var(--k-color-indigo)",
        purple: "var(--k-color-purple)",
        pink: "var(--k-color-pink)",
        red: "var(--k-color-red)",
        orange: "var(--k-color-orange)",
        yellow: "var(--k-color-yellow)",
        green: "var(--k-color-green)",
        teal: "var(--k-color-teal)",
      },
      borderRadius: {
        sm: "var(--k-radius-sm)",
        md: "var(--k-radius-md)",
        lg: "var(--k-radius-lg)",
        xl: "var(--k-radius-xl)",
        "2xl": "var(--k-radius-2xl)",
        full: "var(--k-radius-full)",
      },
      backdropBlur: {
        xs: "var(--k-blur-xs)",
        sm: "var(--k-blur-sm)",
        md: "var(--k-blur-md)",
        lg: "var(--k-blur-lg)",
        xl: "var(--k-blur-xl)",
      },
      boxShadow: {
        e1: "var(--k-elevation-1)",
        e2: "var(--k-elevation-2)",
        e3: "var(--k-elevation-3)",
        e4: "var(--k-elevation-4)",
      },
      fontFamily: {
        sans: "var(--k-font-sans)",
        mono: "var(--k-font-mono)",
      },
    },
  },
};

export default preset;
`;

writeFileSync(resolve(dist, "tailwind-preset.js"), tailwindPreset);

console.log("Karina tokens generated →", dist);
