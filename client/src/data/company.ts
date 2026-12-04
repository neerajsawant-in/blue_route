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
  hours: 'Mon–Sat · 9:00 am – 6:30 pm',
} as const;
