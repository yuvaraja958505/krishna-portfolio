import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost/krishna/backend/api',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      },
      '/backend/uploads': {
        target: 'http://localhost/krishna/backend/uploads',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/backend\/uploads/, '')
      },
      '/uploads': {
        target: 'http://localhost/krishna/backend/uploads',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/uploads/, '')
      }
    }
  }
});
