/**
 * Color utilities for Sekar theme derivation.
 *
 * All functions are pure (no DOM) so they are easy to test and can run on both
 * server and client. Supports 3/6-digit hex and `rgb()` / `rgba()` inputs; other
 * formats (e.g. `hsl()`, `var(--x)`) return `null` so callers can safely keep
 * their default values.
 */

/** RGB color with 0–255 channels. */
export interface Rgb {
  r: number;
  g: number;
  b: number;
}

/** Derived accent tokens computed from the primary color. */
export interface DerivedAccentTokens {
  accentStrong: string;
  accentAlt: string;
  accentSoft: string;
  accentHover: string;
  accentText: string;
  ring: string;
  switchOnBg: string;
}

const clamp = (value: number, min = 0, max = 255) =>
  Math.min(max, Math.max(min, value));

/**
 * Parse a color string into RGB.
 *
 * @param input Color in `#rgb`, `#rrggbb`, `rgb(...)`, or `rgba(...)` format.
 * @returns An `Rgb` object, or `null` when the format is not recognized.
 */
export function parseColor(input: string): Rgb | null {
  const value = input.trim();

  const hex = value.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hex?.[1]) {
    const raw = hex[1];
    if (raw.length === 3) {
      const [r, g, b] = raw.split("");
      return {
        r: parseInt(`${r}${r}`, 16),
        g: parseInt(`${g}${g}`, 16),
        b: parseInt(`${b}${b}`, 16),
      };
    }
    return {
      r: parseInt(raw.slice(0, 2), 16),
      g: parseInt(raw.slice(2, 4), 16),
      b: parseInt(raw.slice(4, 6), 16),
    };
  }

  const rgb = value.match(
    /^rgba?\(\s*(\d{1,3})\s*[, ]\s*(\d{1,3})\s*[, ]\s*(\d{1,3})(?:\s*[,/]\s*[\d.]+%?)?\s*\)$/i,
  );
  if (rgb) {
    return {
      r: clamp(Number(rgb[1])),
      g: clamp(Number(rgb[2])),
      b: clamp(Number(rgb[3])),
    };
  }

  return null;
}

/** Convert RGB to a lowercase `#rrggbb` hex string. */
export function toHex({ r, g, b }: Rgb): string {
  const part = (channel: number) =>
    clamp(Math.round(channel)).toString(16).padStart(2, "0");
  return `#${part(r)}${part(g)}${part(b)}`;
}

/**
 * Mix two colors.
 *
 * @param a Base color.
 * @param b Target color.
 * @param weight Proportion of color `b` (0 = all `a`, 1 = all `b`).
 */
export function mixColor(a: Rgb, b: Rgb, weight: number): Rgb {
  const t = Math.min(1, Math.max(0, weight));
  return {
    r: a.r + (b.r - a.r) * t,
    g: a.g + (b.g - a.g) * t,
    b: a.b + (b.b - a.b) * t,
  };
}

/** Relative luminance (WCAG) of an RGB color. */
export function luminance({ r, g, b }: Rgb): number {
  const channel = (value: number) => {
    const c = value / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** WCAG contrast ratio between two colors. */
export function contrastRatio(a: Rgb, b: Rgb): number {
  const la = luminance(a);
  const lb = luminance(b);
  const lighter = Math.max(la, lb);
  const darker = Math.min(la, lb);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Pick the text color (white or ink) with the highest contrast against the background.
 *
 * @param background Solid background color.
 * @param ink Dark text color (default `#1b1530`).
 */
export function contrastText(background: Rgb, ink: Rgb = { r: 0x1b, g: 0x15, b: 0x30 }): string {
  const white: Rgb = { r: 255, g: 255, b: 255 };
  return contrastRatio(background, white) >= contrastRatio(background, ink)
    ? "#ffffff"
    : toHex(ink);
}

/** Context options for accent token derivation. */
export interface DeriveAccentOptions {
  /** Page background; used to build `accentSoft`. Default `#fff8ec`. */
  background?: string;
  /** Dark text color for contrast. Default `#1b1530`. */
  ink?: string;
}

/**
 * Compute derived accent tokens from a single primary color.
 *
 * Produces `accentStrong`, `accentAlt`, `accentSoft`, `accentHover`,
 * `accentText`, `ring`, and `switchOnBg` so all components stay consistent
 * when consumers only override `accent`.
 *
 * @param accent Primary color (hex/rgb).
 * @param options Background & ink context.
 * @returns Derived tokens, or `undefined` when `accent` cannot be parsed.
 */
export function deriveAccentTokens(
  accent: string,
  options: DeriveAccentOptions = {},
): DerivedAccentTokens | undefined {
  const base = parseColor(accent);
  if (!base) return undefined;

  const white: Rgb = { r: 255, g: 255, b: 255 };
  const black: Rgb = { r: 0, g: 0, b: 0 };
  const background = parseColor(options.background ?? "#fff8ec") ?? {
    r: 0xff,
    g: 0xf8,
    b: 0xec,
  };
  const ink = parseColor(options.ink ?? "#1b1530") ?? { r: 0x1b, g: 0x15, b: 0x30 };

  const strong = toHex(mixColor(base, white, 0.18));
  const alt = toHex(mixColor(base, black, 0.3));
  const soft = toHex(mixColor(base, background, 0.86));
  const hover = toHex(mixColor(base, black, 0.15));
  const text = contrastText(base, ink);

  return {
    accentStrong: strong,
    accentAlt: alt,
    accentSoft: soft,
    accentHover: hover,
    accentText: text,
    ring: toHex(base),
    switchOnBg: toHex(base),
  };
}
