import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { defineConfig, type Plugin, type ResolvedConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { NOT_FOUND, PAGES, crawlerBody, headTags, llmsTxt, pageMeta, pageUrl, type PageMeta } from './src/data/seo';

const API_PORT = process.env.API_PORT ?? '4000';
// GitHub Pages serves the site from /<repo>/; set BASE_PATH=/blue_route/ for that build.
const BASE = process.env.BASE_PATH ?? '/';
// Public address of the site, for canonical links, sitemap and share cards.
const SITE_URL = (process.env.SITE_URL ?? `http://localhost:4173${BASE}`).replace(/\/?$/, '/');

const SEO_SLOT = /<!--seo:start-->[\s\S]*?<!--seo:end-->|<!--seo-->/;
const ROOT_SLOT = /<div id="root">[\s\S]*?<\/div><!--root:end-->|<div id="root"><\/div>/;
const withHead = (html: string, page: PageMeta): string =>
  html
    .replace(SEO_SLOT, `<!--seo:start-->\n    ${headTags(SITE_URL, page)}\n    <!--seo:end-->`)
    .replace(ROOT_SLOT, `<div id="root">${crawlerBody(SITE_URL, page)}</div><!--root:end-->`);

/**
 * Search-engine output for a static host:
 * - index.html gets the home page's title, description, canonical, Open Graph and schema.org tags;
 * - every other route gets its own <route>/index.html with its own tags, so crawlers and link
 *   previews see the right page with a 200 status, before any JavaScript runs;
 * - 404.html (noindex) catches unknown URLs and still boots the app;
 * - sitemap.xml and robots.txt list the pages.
 */
function seoPages(): Plugin {
  let config: ResolvedConfig;
  return {
    name: 'blueroute-seo-pages',
    configResolved(c) {
      config = c;
    },
    transformIndexHtml(html) {
      return withHead(html, pageMeta('/'));
    },
    async closeBundle() {
      if (config.command !== 'build') return;
      const out = config.build.outDir;
      const html = await readFile(join(out, 'index.html'), 'utf8');
      const write = async (file: string, body: string): Promise<void> => {
        await mkdir(dirname(join(out, file)), { recursive: true });
        await writeFile(join(out, file), body);
      };
      for (const page of PAGES) {
        if (page.path !== '/') await write(join(page.path.slice(1), 'index.html'), withHead(html, page));
      }
      await write('404.html', withHead(html, NOT_FOUND));
      const today = new Date().toISOString().slice(0, 10);
      const urls = PAGES.map(
        (p) =>
          `  <url><loc>${pageUrl(SITE_URL, p.path)}</loc><lastmod>${today}</lastmod>` +
          `<changefreq>${p.changefreq ?? 'monthly'}</changefreq><priority>${(p.priority ?? 0.5).toFixed(1)}</priority></url>`,
      );
      await write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
      await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}sitemap.xml\n`);
      await write('llms.txt', llmsTxt(SITE_URL));
    },
  };
}

export default defineConfig({
  base: BASE,
  plugins: [react(), seoPages()],
  build: {
    target: ['es2020', 'safari14'],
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
