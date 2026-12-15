import { describe, expect, test } from "bun:test";
import { themeToCssVars } from "./provider";

describe("themeToCssVars", () => {
  test("memetakan font, warna, dan shadow ke CSS variables", () => {
    const vars = themeToCssVars({
      fontDisplay: '"Inter", sans-serif',
      fontBody: '"Inter Variable", sans-serif',
      fontMono: '"JetBrains Mono", monospace',
      accent: "#2563eb",
      background: "#ffffff",
      shadow: "#000000",
    });

    expect(vars["--k-font-display"]).toBe('"Inter", sans-serif');
    expect(vars["--k-font-sans"]).toBe('"Inter Variable", sans-serif');
    expect(vars["--k-font-mono"]).toBe('"JetBrains Mono", monospace');
    expect(vars["--k-color-accent"]).toBe("#2563eb");
    expect(vars["--k-color-bg"]).toBe("#ffffff");
    expect(vars["--k-color-shadow"]).toBe("#000000");
  });

  test("radius angka dikonversi ke px dan berlaku ke semua token radius", () => {
    const vars = themeToCssVars({ radius: 12 });
    expect(vars["--k-radius-md"]).toBe("12px");
    expect(vars["--k-radius-full"]).toBe("12px");
  });

  test("radius string dipakai apa adanya dan field kosong diabaikan", () => {
    const vars = themeToCssVars({ radius: "0.75rem" });
    expect(vars["--k-radius-lg"]).toBe("0.75rem");
    expect(Object.keys(vars).every((key) => key.startsWith("--k-"))).toBe(true);
    expect(Object.keys(themeToCssVars({}))).toHaveLength(0);
  });
});

describe("themeToCssVars — derivasi accent", () => {
  test("accent mengisi token turunan yang tidak disebut eksplisit", () => {
    const vars = themeToCssVars({ accent: "#2563eb" });
    expect(vars["--k-color-accent"]).toBe("#2563eb");
    expect(vars["--k-color-accent-strong"]).toBeDefined();
    expect(vars["--k-color-accent-alt"]).toBeDefined();
    expect(vars["--k-color-accent-soft"]).toBeDefined();
    expect(vars["--k-color-accent-hover"]).toBeDefined();
    expect(vars["--k-color-ring"]).toBe("#2563eb");
    expect(vars["--k-color-switch-on-bg"]).toBe("#2563eb");
    expect(vars["--k-color-accent-text"]).toBeDefined();
  });

  test("override eksplisit menang atas hasil derivasi", () => {
    const vars = themeToCssVars({
      accent: "#2563eb",
      accentSoft: "#eeeeee",
      accentText: "#000000",
    });
    expect(vars["--k-color-accent-soft"]).toBe("#eeeeee");
    expect(vars["--k-color-accent-text"]).toBe("#000000");
  });

  test("accent tidak valid hanya mengisi --k-color-accent tanpa turunan", () => {
    const vars = themeToCssVars({ accent: "var(--brand)" });
    expect(vars["--k-color-accent"]).toBe("var(--brand)");
    expect(vars["--k-color-accent-strong"]).toBeUndefined();
  });
});
