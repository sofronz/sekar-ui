import { copyFileSync, mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import postcss from "postcss";
import tailwindcss from "tailwindcss";
import autoprefixer from "autoprefixer";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const repo = resolve(root, "../..");
const dist = resolve(root, "dist");
const require = createRequire(import.meta.url);

mkdirSync(dist, { recursive: true });
mkdirSync(resolve(dist, "fonts"), { recursive: true });

/** Copy font CSS + font files from @fontsource, rewriting urls to ./fonts. */
function buildFontsCss() {
  const fontDirs = new Map();
  const cssChunks = [];

  const sources = [
    { pkg: "@fontsource/fredoka", files: ["400.css", "500.css", "600.css", "700.css"] },
    { pkg: "@fontsource-variable/plus-jakarta-sans", files: ["index.css"] },
  ];

  for (const source of sources) {
    for (const file of source.files) {
      const cssPath = require.resolve(`${source.pkg}/${file}`);
      const pkgDir = dirname(cssPath);
      let css = readFileSync(cssPath, "utf8");

      css = css.replace(
        /url\((['"]?)\.\/files\/([^)'"]+)\1\)/g,
        (_match, _quote, filename) => {
          const src = resolve(pkgDir, "files", filename);
          const dest = resolve(dist, "fonts", filename);
          if (existsSync(src)) {
            copyFileSync(src, dest);
            fontDirs.set(filename, dest);
          }
          return `url(./fonts/${filename})`;
        },
      );

      cssChunks.push(`/* ${source.pkg}/${file} */\n${css.trim()}`);
    }
  }

  return cssChunks.join("\n\n");
}

/** Compile Tailwind utilities used by the internal components. */
async function buildTailwindCss() {
  const presetPath = resolve(repo, "packages/tokens/dist/tailwind-preset.js");
  const presetModule = await import(pathToFileURL(presetPath).href);
  const preset = presetModule.default ?? presetModule;

  const input = `
@tailwind utilities;
`;

  const config = {
    content: [
      resolve(repo, "packages/react/src/**/*.{ts,tsx}"),
      resolve(repo, "packages/icons/src/**/*.{ts,tsx}"),
      resolve(root, "src/**/*.{ts,tsx}"),
    ],
    presets: [preset],
    corePlugins: { preflight: false },
  };

  const result = await postcss([tailwindcss(config), autoprefixer]).process(input, {
    from: undefined,
  });
  return result.css;
}

const read = (path) => readFileSync(resolve(repo, path), "utf8");

const fontsCss = buildFontsCss();
const tokensCss = read("packages/tokens/dist/tokens.css");
const baseCss = read("packages/tokens/dist/base.css");
const surfaceCss = ["base.css", "panel.css", "effects.css", "prose.css"]
  .map((file) => read(`packages/surface/src/${file}`))
  .join("\n");
const tailwindCss = await buildTailwindCss();

// Minimal reset so `border-*` utilities work without Tailwind preflight.
const minimalReset = `
/* Minimal reset (preflight disabled so it doesn't interfere with consumer apps) */
*, ::before, ::after {
  box-sizing: border-box;
  border-width: 0;
  border-style: solid;
  border-color: var(--k-color-border);
}
`;

const styles = [
  "/* @sofronzz/sekar-ui styles — generated. Includes fonts, tokens, surface, and component utilities. */",
  fontsCss,
  tokensCss,
  baseCss,
  surfaceCss,
  minimalReset,
  tailwindCss,
].join("\n\n");

writeFileSync(resolve(dist, "styles.css"), styles);

// Tailwind preset for consumers who want to extend Tailwind themselves.
const presetSrc = resolve(repo, "packages/tokens/dist/tailwind-preset.js");
if (existsSync(presetSrc)) copyFileSync(presetSrc, resolve(dist, "tailwind-preset.js"));

const sizeKb = (Buffer.byteLength(styles) / 1024).toFixed(1);
console.log(`@sofronzz/sekar-ui styles.css generated (${sizeKb} kB) + fonts + tailwind-preset`);
