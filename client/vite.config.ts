import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const API_PORT = process.env.API_PORT ?? '4000';

export default defineConfig({
  // GitHub Pages serves the site from /<repo>/; set BASE_PATH=/blue_route/ for that build.
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
  build: {
    target: 'es2022',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks: (id) => (/node_modules\/(gsap|lenis)/.test(id) ? 'motion' : /node_modules\/react/.test(id) ? 'react' : undefined),
      },
    },
  },
  server: {
    port: 5173,
    strictPort: true,
    proxy: { '/api': `http://localhost:${API_PORT}` },
  },
  preview: { port: 4173, proxy: { '/api': `http://localhost:${API_PORT}` } },
});
