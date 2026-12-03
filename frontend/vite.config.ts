import path from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const proxyConfig = {
  '/api': {
    target: 'http://localhost:5241',
    changeOrigin: true,
  },
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: ['fall2026-comp307-group10.cs.mcgill.ca', 'localhost'],
    proxy: proxyConfig,
  },
  preview: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: ['fall2026-comp307-group10.cs.mcgill.ca', 'localhost'],
    proxy: proxyConfig,
  },
})
