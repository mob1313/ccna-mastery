import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: process.env.BASE_PATH || './',
  plugins: [react()],
  build: {
    outDir: process.env.OUT_DIR || 'dist',
    emptyOutDir: true,
  },
  server: { host: true, port: 5173 },
  preview: { host: true, port: 4173 },
})
