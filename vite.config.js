import { resolve } from "node:path"

import { defineConfig } from "vite"

export default defineConfig({
  build: {
    target: "es2020",
    lib: {
      entry: resolve(import.meta.dirname, "src/index.js"),
      name: "MIDIWire",
      fileName: (format) => (format === "cjs" ? "midiwire.cjs" : `midiwire.${format}.js`),
      formats: ["es", "cjs", "umd"],
    },
    rollupOptions: {
      output: {
        exports: "named",
      },
    },
  },

  server: {
    open: "/examples/index.html",
  },

  test: {
    environment: "jsdom",
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html", "lcov"],
      reportsDirectory: "./coverage",
      exclude: ["tests/**", "examples/**", "docs/**", "*.config.js", "**/*.test.js", "coverage/**"],
    },
  },
})
