import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  root: resolve(__dirname, "variants/rider"),
  publicDir: resolve(__dirname, "public"),
  base: "./",
  plugins: [react()],
  server: {
    host: true
  },
  preview: {
    host: true
  },
  build: {
    outDir: resolve(__dirname, "dist-rider"),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: resolve(__dirname, "variants/rider/index.html"),
        privacy: resolve(__dirname, "variants/rider/privacy.html")
      }
    }
  }
});
