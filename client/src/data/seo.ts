import { COMPANY } from './company';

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
  /** Keep out of search results (404). */
  noindex?: boolean;
  changefreq?: 'weekly' | 'monthly' | 'yearly';
  priority?: number;
}

export const SITE_NAME = 'Blueroute Logistics';
/** Social-share preview image, served from client/public. */
export const OG_IMAGE = 'og-image.jpg';

export const PAGES: readonly PageMeta[] = [
  {
    path: '/',
    title: 'Blueroute Logistics | Freight Forwarding & Logistics Company in Navi Mumbai',
    description:
      'Blueroute Logistics India Pvt. Ltd. — freight forwarding, road transportation, customs clearance, warehousing and supply chain solutions from Navi Mumbai to India and the world.',
    changefreq: 'monthly',
    priority: 1,
  },
  {
    path: '/about',
    title: 'About Us | Blueroute Logistics India Pvt. Ltd.',
    description:
      'Meet Blueroute Logistics: a Navi Mumbai freight forwarding and logistics partner built on reliable, efficient, safe and on-time delivery. Our story, strengths, vision and mission.',
    changefreq: 'yearly',
    priority: 0.7,
  },
  {
    path: '/services',
    title: 'Logistics Services: Transport, Warehousing & Supply Chain | Blueroute Logistics',
    description:
      'Transportation, express distribution, warehousing and storage, supply chain solutions, value-added services and e-commerce logistics across India and global markets.',
    changefreq: 'monthly',
    priority: 0.9,
  },
  {
    path: '/enquiry',
    title: 'Import & Export Freight Quote | Blueroute Logistics',
    description:
      'Request an import or export quote for sea, air or road freight with customs clearance and door delivery. Quotes usually within one business day.',
    changefreq: 'monthly',
    priority: 0.9,
  },
  {
    path: '/gallery',
    title: 'Gallery: Fleet, Warehouses & Freight | Blueroute Logistics',
    description: 'Photos of the Blueroute Logistics fleet, warehouse facilities and freight on the move across road, rail, sea and air.',
    changefreq: 'monthly',
    priority: 0.5,
  },
  {
    path: '/contact',
    title: 'Contact Blueroute Logistics | CBD Belapur, Navi Mumbai',
    description: `Call ${COMPANY.phones[0].label}, email ${COMPANY.email} or book an appointment with Blueroute Logistics at ${COMPANY.shortAddress}.`,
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

/** schema.org data for Google's business panel and rich results. */
export function organizationJsonLd(siteUrl: string): Record<string, unknown> {
  const root = siteUrl.replace(/\/?$/, '/');
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    '@id': `${root}#organization`,
    name: COMPANY.name,
    alternateName: SITE_NAME,
    url: root,
    logo: `${root}favicon.png`,
    image: `${root}${OG_IMAGE}`,
    email: COMPANY.email,
    telephone: COMPANY.phones.map((p) => p.tel),
    slogan: 'Reliable | Efficient | Safe | On-time.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'C-201, 2nd Floor, Belapur Railway Station Complex, Tower-8, CBD Belapur',
      addressLocality: 'Navi Mumbai',
      addressRegion: 'Maharashtra',
      postalCode: '400614',
      addressCountry: 'IN',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 19.02, longitude: 73.04 },
    hasMap: COMPANY.mapsUrl,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '18:30',
      },
    ],
    areaServed: ['India', 'Worldwide'],
    knowsAbout: ['Freight forwarding', 'Import and export logistics', 'Customs clearance', 'Road transportation', 'Warehousing', 'Supply chain management'],
  };
}

const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** The <head> tags for one page, as written into the static HTML at build time. */
export function headTags(siteUrl: string, page: PageMeta): string {
  const root = siteUrl.replace(/\/?$/, '/');
  const url = pageUrl(siteUrl, page.path);
  const tags = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<meta name="robots" content="${page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}" />`,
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
    `<meta property="og:image:alt" content="Blueroute Logistics branded truck at a warehouse" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${root}${OG_IMAGE}" />`,
    `<script type="application/ld+json">${JSON.stringify(organizationJsonLd(siteUrl)).replace(/</g, '\\u003c')}</script>`,
  ];
  return tags.filter(Boolean).join('\n    ');
}
