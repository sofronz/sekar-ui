"use client";

import * as React from "react";

/**
 * Token tema yang bisa di-override pemakai.
 *
 * Semua nilai dipetakan ke CSS variables `--k-*` pada `:root`, sehingga
 * komponen Sekar otomatis mengikuti tanpa perlu mengubah class.
 */
export interface SekarTheme {
  /** Font untuk heading/display (default: Fredoka). */
  fontDisplay?: string;
  /** Font untuk body/UI (default: Plus Jakarta Sans Variable). */
  fontBody?: string;
  /** Font monospace. */
  fontMono?: string;
  /** Warna aksen utama. */
  accent?: string;
  /** Warna aksen lebih terang (hover/highlight). */
  accentStrong?: string;
  /** Warna aksen lebih gelap (teks di atas soft background). */
  accentAlt?: string;
  /** Background lembut untuk aksen. */
  accentSoft?: string;
  /** Warna teks di atas aksen solid. */
  accentText?: string;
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

/** Konversi objek tema menjadi map CSS variable `--k-*`. */
export function themeToCssVars(theme: SekarTheme): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const [key, cssVar] of Object.entries(THEME_VARS)) {
    const value = theme[key as keyof typeof THEME_VARS];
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
