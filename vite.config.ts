import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

/** The host serves /apps/<slug>/ from its index.html; the dev server needs to be told. */
const appCopies: Plugin = {
  name: "app-copies",
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      req.url = req.url?.replace(/^(\/apps\/[\w-]+\/)(?=\?|$)/, "$1index.html");
      next();
    });
  },
};

export default defineConfig({
  plugins: [
    react(),
    appCopies,
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
    target: "es2020",
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
