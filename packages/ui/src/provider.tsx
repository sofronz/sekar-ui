"use client";

import * as React from "react";
import { deriveAccentTokens } from "./color";

/**
 * Token tema yang bisa di-override pemakai.
 *
 * Semua nilai dipetakan ke CSS variables `--k-*` pada `:root`, sehingga
 * komponen Sekar otomatis mengikuti tanpa perlu mengubah class.
 *
 * Saat `accent` diisi, token turunan (`accentStrong`, `accentAlt`,
 * `accentSoft`, `accentHover`, `accentText`, `ring`, `switchOnBg`) dihitung
 * otomatis kecuali di-override eksplisit.
 */
export interface SekarTheme {
  /** Font untuk heading/display (default: Fredoka). */
  fontDisplay?: string;
  /** Font untuk body/UI (default: Plus Jakarta Sans Variable). */
  fontBody?: string;
  /** Font monospace. */
  fontMono?: string;
  /** Warna aksen utama (primary). */
  accent?: string;
  /** Warna aksen lebih terang (hover/highlight). */
  accentStrong?: string;
  /** Warna aksen lebih gelap (teks di atas soft background). */
  accentAlt?: string;
  /** Background lembut untuk aksen. */
  accentSoft?: string;
  /** Warna teks di atas aksen solid. */
  accentText?: string;
  /** Warna aksen saat hover (default turunan dari `accent`). */
  accentHover?: string;
  /** Warna focus ring (default `accent`). */
  ring?: string;
  /** Background switch saat aktif (default `accent`). */
  switchOnBg?: string;
  /** Background switch saat nonaktif. */
  switchOffBg?: string;
  /** Warna thumb switch. */
  switchThumb?: string;
  /** Background halaman. */
  background?: string;
  /** Warna panel/kartu utama. */
  surface?: string;
  /** Warna panel sekunder. */
  surfaceAlt?: string;
  /** Warna area inset. */
  surfaceInset?: string;
  /** Warna teks utama. */
  text?: string;
  /** Warna teks muted. */
  textMuted?: string;
  /** Warna border. */
  border?: string;
  /** Warna border tebal/ink. */
  borderStrong?: string;
  /** Warna shadow pop. */
  shadow?: string;
  /** Radius global (angka px atau CSS length). */
  radius?: number | string;
}

const RADIUS_KEYS = [
  "--k-radius-xs",
  "--k-radius-sm",
  "--k-radius-md",
  "--k-radius-lg",
  "--k-radius-xl",
  "--k-radius-2xl",
  "--k-radius-3xl",
  "--k-radius-full",
];

const THEME_VARS: Record<Exclude<keyof SekarTheme, "radius">, string> = {
  fontDisplay: "--k-font-display",
  fontBody: "--k-font-sans",
  fontMono: "--k-font-mono",
  accent: "--k-color-accent",
  accentStrong: "--k-color-accent-strong",
  accentAlt: "--k-color-accent-alt",
  accentSoft: "--k-color-accent-soft",
  accentText: "--k-color-accent-text",
  accentHover: "--k-color-accent-hover",
  ring: "--k-color-ring",
  switchOnBg: "--k-color-switch-on-bg",
  switchOffBg: "--k-color-switch-off-bg",
  switchThumb: "--k-color-switch-thumb",
  background: "--k-color-bg",
  surface: "--k-color-surface",
  surfaceAlt: "--k-color-surface-alt",
  surfaceInset: "--k-color-surface-inset",
  text: "--k-color-text",
  textMuted: "--k-color-text-muted",
  border: "--k-color-border",
  borderStrong: "--k-color-border-strong",
  shadow: "--k-color-shadow",
};

/** Key tema yang dihitung ulang dari `accent` bila tidak diisi eksplisit. */
const DERIVED_FROM_ACCENT = [
  "accentStrong",
  "accentAlt",
  "accentSoft",
  "accentHover",
  "accentText",
  "ring",
  "switchOnBg",
] as const;

/**
 * Konversi objek tema menjadi map CSS variable `--k-*`.
 *
 * Bila `theme.accent` diisi, token aksen turunan yang tidak disebut eksplisit
 * akan didapat dari {@link deriveAccentTokens} agar palet tetap harmonis.
 */
export function themeToCssVars(theme: SekarTheme): Record<string, string> {
  const vars: Record<string, string> = {};
  const derived = theme.accent
    ? deriveAccentTokens(theme.accent, {
        background: theme.background,
        ink: theme.text,
      })
    : undefined;

  for (const [key, cssVar] of Object.entries(THEME_VARS)) {
    const explicit = theme[key as keyof typeof THEME_VARS];
    let value: string | undefined = explicit;
    if (!value && derived && (DERIVED_FROM_ACCENT as readonly string[]).includes(key)) {
      value = derived[key as keyof typeof derived];
    }
    if (value) vars[cssVar] = value;
  }

  if (theme.radius !== undefined) {
    const radius =
      typeof theme.radius === "number" ? `${theme.radius}px` : theme.radius;
    for (const key of RADIUS_KEYS) vars[key] = radius;
  }
  return vars;
}

/**
 * Buat objek tema lengkap dari satu warna primary.
 *
 * Token turunan aksen dihitung otomatis, lalu field tambahan pada `theme`
 * (font, radius, surface, dst.) menimpa hasil default.
 *
 * @param theme Tema dengan minimal `accent`.
 * @returns Tema siap dikirim ke `<SekarProvider theme={...} />`.
 */
export function createSekarTheme(
  theme: SekarTheme & { accent: string },
): SekarTheme {
  const derived = deriveAccentTokens(theme.accent, {
    background: theme.background,
    ink: theme.text,
  });
  return { ...theme, ...derived, ...theme };
}

/**
 * Provider opsional untuk override tema Sekar lewat JS/JSX.
 *
 * Menerapkan token sebagai CSS variables di `document.documentElement` dan
 * mengembalikannya saat unmount. Tanpa provider, tema default Sekar dipakai.
 */
export function SekarProvider({
  theme,
  children,
}: {
  theme?: SekarTheme;
  children: React.ReactNode;
}) {
  const signature = theme ? JSON.stringify(theme) : "";

  React.useLayoutEffect(() => {
    if (!theme) return;
    const root = document.documentElement;
    const vars = themeToCssVars(theme);
    const previous: Record<string, string> = {};

    for (const [key, value] of Object.entries(vars)) {
      previous[key] = root.style.getPropertyValue(key);
      root.style.setProperty(key, value);
    }

    return () => {
      for (const [key, value] of Object.entries(previous)) {
        if (value) root.style.setProperty(key, value);
        else root.style.removeProperty(key);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signature]);

  return <>{children}</>;
}

export { deriveAccentTokens };
