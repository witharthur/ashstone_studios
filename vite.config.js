import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "./",
  build: {
    cssCodeSplit: true,
    minify: "esbuild",
    rollupOptions: {
      treeshake: {
        preset: "recommended",
      },
    },
    target: "es2020",
  },
  plugins: [react()],
});
