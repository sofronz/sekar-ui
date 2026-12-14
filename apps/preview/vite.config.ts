import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (!id.includes("node_modules")) return undefined;
          if (id.includes("@radix-ui")) return "radix";
          // Sisanya (react, react-dom, scheduler, router) tetap satu chunk
          // untuk menghindari circular dependency antar chunk.
          return "vendor";
        },
      },
    },
  },
});
