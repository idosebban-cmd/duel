import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative paths, so the build works from any folder or host.
  base: './',
  plugins: [react(), tailwindcss()],
  // Stops Vite picking up the parent project's postcss.config.js.
  css: { postcss: { plugins: [] } },
  // `host: true` lets a tablet on the same wifi open the dev server.
  server: { host: true },
  // All 300 questions ship in one bundle on purpose, so the app works offline once loaded.
  build: { chunkSizeWarningLimit: 1500 },
})
