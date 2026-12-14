import { defineConfig } from "vite";
import { resolve } from "node:path";

// Each tool is its own static HTML page so search engines see the text without running JS.
export default defineConfig({
  base: "/dailytools/",
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, "index.html"),
        "char-counter": resolve(import.meta.dirname, "char-counter/index.html"),
      },
    },
  },
});
