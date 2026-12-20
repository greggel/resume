import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const base = process.env.VITE_BASE_PATH || "/";

export default defineConfig({
  plugins: [react()],
  base,
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
  server: {
    host: "127.0.0.1",
    // trycloudflare + Grok Build live preview proxies send non-local Host headers
    allowedHosts: true,
  },
  preview: {
    host: "127.0.0.1",
    allowedHosts: true,
  },
});