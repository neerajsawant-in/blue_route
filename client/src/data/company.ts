/** Company details. Kept free of asset imports so the build config can read it too (SEO pages, structured data). */
export const COMPANY = {
  name: 'Blueroute Logistics India Pvt. Ltd.',
  address: 'C-201, 2nd Floor, Belapur Railway Station Complex, Tower-8, CBD Belapur, Navi Mumbai, Maharashtra 400614',
  shortAddress: 'C-201, Belapur Railway Station Complex, Tower-8, CBD Belapur, Navi Mumbai',
  mapsUrl: 'https://maps.app.goo.gl/ft3mCVmZbCC1AJvU6',
  email: 'info@blueroutelogistics.co.in',
  enquiryEmail: 'enquiry@blueroutelogistics.co.in',
  phones: [
    { label: '+91 98922 72769', short: '98922 72769', tel: '+919892272769' },
    { label: '+91 98928 55033', short: '98928 55033', tel: '+919892855033' },
  ],
} as const;

export const DIRECTORS = [
  { name: 'Shadab Shaikh', role: 'Director' },
  { name: 'Vaibhav Kamble', role: 'Director' },
  { name: 'Firoj Sayyad', role: 'Director' },
] as const;

/** Company description on the About page, reused in the crawler-readable HTML. */
export const ABOUT_TEXT = [
  'Blueroute Logistics India Private Limited is a fast-growing, customer-focused logistics and supply chain solutions company committed to delivering reliable, efficient and flexible transportation services across India and beyond.',
  'We provide end-to-end logistics services supported by a strong network, modern infrastructure and a team of dedicated logistics professionals. From transportation and freight management to warehousing, distribution and supply chain coordination, we deliver customised solutions designed for businesses across different industries.',
  'Our commitment to quality, safety, transparency and timely delivery helps businesses maintain smooth and uninterrupted supply chain operations.',
] as const;
