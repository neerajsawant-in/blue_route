import { useEffect } from 'react';
import { pageMeta, pageUrl } from '../data/seo';

/** Finds a <meta>/<link> in <head>, creating it if the page was loaded without it (dev server). */
function headEl(selector: string, create: () => HTMLElement): HTMLElement {
  return document.head.querySelector<HTMLElement>(selector) ?? document.head.appendChild(create());
}

function setMeta(attr: 'name' | 'property', key: string, content: string): void {
  headEl(`meta[${attr}="${key}"]`, () => {
    const m = document.createElement('meta');
    m.setAttribute(attr, key);
    return m;
  }).setAttribute('content', content);
}

/**
 * Keeps <head> in step with the current page during in-app navigation. Each route's first load
 * already has these tags in its static HTML (written at build time from data/seo.ts).
 */
export function Seo({ path }: { path: string }) {
  useEffect(() => {
    const page = pageMeta(path);
    const url = pageUrl(location.origin + import.meta.env.BASE_URL, page.path);
    document.title = page.title;
    setMeta('name', 'description', page.description);
    setMeta('name', 'robots', page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1');
    setMeta('property', 'og:title', page.title);
    setMeta('property', 'og:description', page.description);
    setMeta('property', 'og:url', url);
    setMeta('name', 'twitter:title', page.title);
    setMeta('name', 'twitter:description', page.description);
    const canonical = document.head.querySelector('link[rel="canonical"]');
    if (page.noindex) canonical?.remove();
    else {
      headEl('link[rel="canonical"]', () => {
        const l = document.createElement('link');
        l.rel = 'canonical';
        return l;
      }).setAttribute('href', url);
    }
  }, [path]);
  return null;
}
