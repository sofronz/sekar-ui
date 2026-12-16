import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  dts: { resolve: ["@sekar/react", "@sekar/icons"] },
  clean: true,
  splitting: false,
  sourcemap: false,
  treeshake: true,
  // Bundle internal workspace packages (including type declarations).
  noExternal: [/^@sekar\//],
  // React & runtime deps stay external (installed by the consumer).
  external: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime"],
  async onSuccess() {
    // Mark the entry as a client module (Next.js app router).
    const file = fileURLToPath(new URL("./dist/index.js", import.meta.url));
    const code = readFileSync(file, "utf8");
    if (!code.startsWith('"use client"')) {
      writeFileSync(file, `"use client";\n${code}`);
    }
  },
});
