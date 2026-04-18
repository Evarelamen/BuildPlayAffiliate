import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    watch: {
      // Poll inside Docker bind mounts where native FS events are unreliable
      usePolling: true,
      interval: 300,
    },
  },
  preview: {
    host: '0.0.0.0',
    port: 3000,
  },
})
