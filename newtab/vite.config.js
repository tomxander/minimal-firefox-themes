import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Builds the new-tab page into dist/, next to manifest.json from public/.
export default defineConfig({
  plugins: [react()],
  base: "./",
  build: { outDir: "dist", emptyOutDir: true, target: "firefox128", chunkSizeWarningLimit: 1200 },
});
