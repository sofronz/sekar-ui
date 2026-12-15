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
