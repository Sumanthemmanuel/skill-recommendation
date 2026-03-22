import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true, // Allow access from network
    port: 5173,
    // Proxy /api requests to the local Node.js server during development
    '/api': {
      target: 'http://localhost:5001',
      changeOrigin: true,
    }
  }
})