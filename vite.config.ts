import { defineConfig, type Plugin } from 'vite';
import { readFileSync } from 'node:fs';
import { resolve, basename } from 'node:path';

const root = import.meta.dirname;
const pages = ['index', 'about', 'services', 'gallery', 'contact', 'enquiry'] as const;

/**
 * Inlines `<include src="partials/x.html"></include>` tags so every page
 * shares one header/footer, and marks the current page's nav links active.
 */
function htmlPartials(): Plugin {
  const INCLUDE = /<include\s+src="([^"]+)"\s*><\/include>/g;
  return {
    name: 'blueroute:html-partials',
    enforce: 'pre',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const page = basename(ctx.filename) || 'index.html';
        const withPartials = html.replace(INCLUDE, (_m, src: string) => readFileSync(resolve(root, src), 'utf-8'));
        return withPartials.replace(
          new RegExp(`(<a href="${page.replace('.', '\\.')}")(>)`, 'g'),
          '$1 class="is-active" aria-current="page"$2',
        );
      },
    },
    handleHotUpdate({ file, server }) {
      if (file.includes('/partials/')) server.ws.send({ type: 'full-reload' });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [htmlPartials()],
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p, resolve(root, `${p}.html`)])),
    },
  },
  server: { port: 5173, strictPort: true },
  preview: { port: 4173 },
});
