import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url))
    }
  },
  build: {
    // Highcharts + its accessibility module are ~630 kB on their own
    chunkSizeWarningLimit: 700,
    rolldownOptions: {
      output: {
        // Keep Highcharts in its own chunk so it caches separately
        codeSplitting: {
          groups: [{ name: "highcharts", test: /node_modules[\\/]highcharts/ }]
        }
      }
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        // Bootstrap 5.3 still uses @import and global Sass functions internally
        silenceDeprecations: ["import", "global-builtin", "color-functions", "if-function"],
        quietDeps: true
      }
    }
  }
});
