import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  root: resolve(__dirname, "variants/driver"),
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
    outDir: resolve(__dirname, "dist-driver"),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: resolve(__dirname, "variants/driver/index.html"),
        privacy: resolve(__dirname, "variants/driver/privacy.html")
      }
    }
  }
});
