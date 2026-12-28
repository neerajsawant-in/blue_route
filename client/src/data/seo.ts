import { ABOUT_TEXT, COMPANY, DIRECTORS } from './company';
import { FAQS, PAGE_FAQS } from './faq';
import { SERVICE_TEXT } from './services';

/**
 * Search metadata for every page. Used in two places:
 * - at build time (vite.config.ts) to write a real HTML file per route with its own <head>,
 *   plus sitemap.xml and robots.txt, so crawlers get a 200 and the right tags without running JS;
 * - at runtime (components/Seo.tsx) to keep the tags in step during in-app navigation.
 */

export interface PageMeta {
  /** Route path, e.g. "/services". */
  path: string;
  title: string;
  description: string;
  /** The page's visible H1, repeated in the crawler-readable HTML and breadcrumbs. */
  h1?: string;
  /** Breadcrumb label for inner pages. */
  crumb?: string;
  /** Keep out of search results (404). */
  noindex?: boolean;
  changefreq?: 'weekly' | 'monthly' | 'yearly';
  priority?: number;
}

export const SITE_NAME = 'Blueroute Logistics';
/** Social-share preview image, served from client/public. */
export const OG_IMAGE = 'og-image.jpg';
const PHONE = COMPANY.phones[0].label;

export const PAGES: readonly PageMeta[] = [
  {
    path: '/',
    title: 'Truck Transport & Logistics Company in Navi Mumbai | Blueroute',
    description: `Truck transport & logistics company in Navi Mumbai: FTL & PTL trucking across India, freight forwarding, customs and warehousing. Call ${PHONE}.`,
    h1: 'Truck logistics across every route',
    changefreq: 'monthly',
    priority: 1,
  },
  {
    path: '/about',
    title: 'About Blueroute Logistics | Truck Transport, Navi Mumbai',
    description:
      'Blueroute Logistics India Pvt. Ltd. is a truck transport, freight forwarding and logistics company in Navi Mumbai. Meet our directors and team.',
    h1: 'Your trusted partner for truck transport and logistics',
    crumb: 'About us',
    changefreq: 'yearly',
    priority: 0.7,
  },
  {
    path: '/services',
    title: 'Truck Transport (FTL/PTL) & Logistics Services | Blueroute',
    description:
      'Truck transport (FTL, PTL, milk run), express distribution, warehousing, supply chain and e-commerce logistics from Navi Mumbai across India.',
    h1: 'Truck transport and logistics services',
    crumb: 'Services',
    changefreq: 'monthly',
    priority: 0.9,
  },
  {
    path: '/enquiry',
    title: 'Get a Truck Transport & Freight Quote | Blueroute Logistics',
    description:
      'Get a quote for truck transport, sea or air freight with customs clearance and door delivery.',
    h1: 'Get your freight quote',
    crumb: 'Get a quote',
    changefreq: 'monthly',
    priority: 0.9,
  },
  {
    path: '/contact',
    title: 'Contact Blueroute Logistics | CBD Belapur, Navi Mumbai',
    description: `Call ${PHONE}, email ${COMPANY.email} or visit Blueroute Logistics at ${COMPANY.shortAddress}.`,
    h1: 'Get in touch',
    crumb: 'Contact',
    changefreq: 'yearly',
    priority: 0.8,
  },
];

export const NOT_FOUND: PageMeta = {
  path: '/404',
  title: `Page not found | ${SITE_NAME}`,
  description: 'This page doesn’t exist. Explore Blueroute Logistics services or get in touch.',
  noindex: true,
};

export const pageMeta = (path: string): PageMeta => PAGES.find((p) => p.path === path) ?? NOT_FOUND;

/** Absolute URL of a route; inner pages end in "/" to match the folders GitHub Pages serves. */
export const pageUrl = (siteUrl: string, path: string): string => siteUrl.replace(/\/?$/, '/') + (path === '/' ? '' : `${path.slice(1)}/`);

const rootOf = (siteUrl: string): string => siteUrl.replace(/\/?$/, '/');
const ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: 'C-201, 2nd Floor, Belapur Railway Station Complex, Tower-8, CBD Belapur',
  addressLocality: 'Navi Mumbai',
  addressRegion: 'Maharashtra',
  postalCode: '400614',
  addressCountry: 'IN',
};

/** schema.org data for Google's business panel, rich results and AI answer engines. */
export function organizationJsonLd(siteUrl: string): Record<string, unknown> {
  const root = rootOf(siteUrl);
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    '@id': `${root}#organization`,
    name: COMPANY.name,
    alternateName: [SITE_NAME, 'Blueroute', 'Blue Route Logistics'],
    description:
      'Truck transport and logistics company in Navi Mumbai offering FTL and PTL trucking across India, freight forwarding, customs clearance, warehousing and supply chain solutions.',
    url: root,
    logo: `${root}favicon.png`,
    image: `${root}${OG_IMAGE}`,
    email: COMPANY.email,
    telephone: COMPANY.phones[0].tel,
    contactPoint: COMPANY.phones.map((p) => ({ '@type': 'ContactPoint', telephone: p.tel, contactType: 'sales', areaServed: 'IN' })),
    slogan: 'Reliable | Efficient | Safe | On-time.',
    address: ADDRESS,
    geo: { '@type': 'GeoCoordinates', latitude: 19.02, longitude: 73.04 },
    hasMap: COMPANY.mapsUrl,
    employee: DIRECTORS.map((d) => ({ '@type': 'Person', name: d.name, jobTitle: d.role })),
    areaServed: [
      { '@type': 'City', name: 'Navi Mumbai' },
      { '@type': 'City', name: 'Mumbai' },
      { '@type': 'State', name: 'Maharashtra' },
      { '@type': 'Country', name: 'India' },
    ],
    knowsAbout: ['Truck transport', 'Full Truck Load (FTL)', 'Part Truck Load (PTL)', 'Freight forwarding', 'Import and export logistics', 'Customs clearance', 'Warehousing', 'Supply chain management', 'E-commerce logistics'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Logistics services',
      itemListElement: SERVICE_TEXT.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.short } })),
    },
  };
}

/** Every schema.org block for one page: business, site search box, breadcrumbs, services, FAQ. */
export function jsonLdFor(siteUrl: string, page: PageMeta): Record<string, unknown>[] {
  const root = rootOf(siteUrl);
  const url = pageUrl(siteUrl, page.path);
  const org = { '@id': `${root}#organization` };
  const blocks: Record<string, unknown>[] = [organizationJsonLd(siteUrl)];
  if (page.noindex) return blocks;
  blocks.push({
    '@context': 'https://schema.org',
    '@type': page.path === '/about' ? 'AboutPage' : page.path === '/contact' ? 'ContactPage' : 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: 'en-IN',
    isPartOf: { '@type': 'WebSite', '@id': `${root}#website`, url: root, name: SITE_NAME, publisher: org },
    about: org,
  });
  if (page.crumb) {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: root },
        { '@type': 'ListItem', position: 2, name: page.crumb, item: url },
      ],
    });
  }
  if (page.path === '/services') {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Blueroute Logistics services',
      itemListElement: SERVICE_TEXT.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Service',
          '@id': `${url}#${s.id}`,
          name: s.title,
          serviceType: s.title,
          description: `${s.short} ${s.long}`,
          provider: org,
          areaServed: { '@type': 'Country', name: 'India' },
          url: `${url}#${s.id}`,
        },
      })),
    });
  }
  const faqs = PAGE_FAQS[page.path];
  if (faqs) {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }
  return blocks;
}

const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** The <head> tags for one page, as written into the static HTML at build time. */
export function headTags(siteUrl: string, page: PageMeta): string {
  const root = siteUrl.replace(/\/?$/, '/');
  const url = pageUrl(siteUrl, page.path);
  const tags = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<meta name="robots" content="${page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'}" />`,
    page.noindex ? '' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${root}${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Blueroute Logistics truck at a warehouse in Navi Mumbai" />`,
    `<meta name="geo.region" content="IN-MH" />`,
    `<meta name="geo.placename" content="Navi Mumbai" />`,
    `<meta name="geo.position" content="19.02;73.04" />`,
    `<meta name="ICBM" content="19.02, 73.04" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${root}${OG_IMAGE}" />`,
    ...jsonLdFor(siteUrl, page).map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`),
  ];
  return tags.filter(Boolean).join('\n    ');
}

const NAV_LINKS: Array<[string, string]> = [['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/enquiry', 'Get a quote'], ['/contact', 'Contact']];

/**
 * Plain, readable HTML for each page, written inside #root at build time. Crawlers and AI
 * assistants that don't run JavaScript read this; the app replaces it as soon as it starts.
 * Text matches what the page shows, so it is not hidden or different content.
 */
export function crawlerBody(siteUrl: string, page: PageMeta): string {
  const href = (path: string): string => pageUrl(siteUrl, path);
  const services = SERVICE_TEXT.map(
    (s) => `<li id="${s.id}"><h3><a href="${href('/services')}#${s.id}">${esc(s.title)}</a></h3><p>${esc(s.short)}</p>${page.path === '/services' ? `<p>${esc(s.long)}</p>` : ''}</li>`,
  ).join('');
  const faqs = PAGE_FAQS[page.path];
  const faq = faqs
    ? `<section><h2>Frequently asked questions</h2>${faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}</section>`
    : '';
  const about =
    page.path === '/about'
      ? `<section><h2>About us</h2>${ABOUT_TEXT.map((t) => `<p>${esc(t)}</p>`).join('')}<h2>Directors</h2><ul>${DIRECTORS.map((d) => `<li>${esc(d.name)}, ${esc(d.role)}</li>`).join('')}</ul></section>`
      : '';
  const phones = COMPANY.phones.map((p) => `<a href="tel:${p.tel}">${esc(p.label)}</a>`).join(' · ');
  return [
    `<div class="prerender">`,
    `<nav aria-label="Main">${NAV_LINKS.map(([p, l]) => `<a href="${href(p)}">${l}</a>`).join(' ')}</nav>`,
    `<main>`,
    `<h1>${esc(page.h1 ?? page.title)}</h1>`,
    `<p>${esc(page.description)}</p>`,
    `<p><a href="${href('/enquiry')}">Get a free quote</a> · Call ${phones}</p>`,
    about,
    page.path === '/contact' || page.noindex ? '' : `<section><h2>Our logistics services</h2><ul>${services}</ul></section>`,
    faq,
    `</main>`,
    `<footer><p><strong>${esc(COMPANY.name)}</strong><br />${esc(COMPANY.address)}<br />${phones} · <a href="mailto:${COMPANY.email}">${COMPANY.email}</a></p></footer>`,
    `</div>`,
  ].join('');
}

/** /llms.txt: a short, plain summary of the business for AI assistants (llmstxt.org). */
export function llmsTxt(siteUrl: string): string {
  const lines = [
    `# ${COMPANY.name}`,
    '',
    '> Truck transport and logistics company in CBD Belapur, Navi Mumbai, India. Full Truck Load (FTL), Part Truck Load (PTL) and milk-run trucking across India, plus freight forwarding, customs clearance, warehousing and supply chain solutions.',
    '',
    `- Address: ${COMPANY.address}`,
    `- Phone: ${COMPANY.phones.map((p) => p.label).join(', ')}`,
    `- Email: ${COMPANY.email}`,
    `- Directors: ${DIRECTORS.map((d) => d.name).join(', ')}`,
    `- Get a quote: ${pageUrl(siteUrl, '/enquiry')}`,
    '',
    '## Pages',
    ...PAGES.map((p) => `- [${p.h1 ?? p.title}](${pageUrl(siteUrl, p.path)}): ${p.description}`),
    '',
    '## Services',
    ...SERVICE_TEXT.map((s) => `- ${s.title}: ${s.short}`),
    '',
    '## FAQ',
    ...[...FAQS, ...Object.entries(PAGE_FAQS).flatMap(([path, list]) => (path === '/' ? [] : list))].flatMap((f) => [`### ${f.q}`, f.a, '']),
  ];
  return lines.join('\n');
}
