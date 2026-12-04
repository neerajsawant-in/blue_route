import type { IconName } from '../components/Icon';
import type { CSSProperties } from 'react';
import truckImg from '../assets/img/truck.jpg';
import truckForestImg from '../assets/img/truck-forest.jpg';
import trainImg from '../assets/img/train.jpg';
import cargoPlaneImg from '../assets/img/cargo-plane.jpg';
import shipImg from '../assets/img/ship.webp';
import warehouseImg from '../assets/img/warehouse.png';
import supplyChainImg from '../assets/img/supply-chain.png';
import ecommerceImg from '../assets/img/ecommerce.png';
import valueAddedImg from '../assets/img/value-added.png';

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

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/enquiry', label: 'Import / Export' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
] as const;

export interface Service {
  id: string;
  num: string;
  title: string;
  icon: IconName;
  short: string;
  long: string;
  tags: string[];
  image?: { src: string; alt: string };
}

export const SERVICES: Service[] = [
  {
    id: 'transport', num: '01', title: 'Transportation Services', icon: 'truck',
    short: 'Full Truck Load (FTL), Part Truck Load (PTL) and Milk Run services for all major industries with on-time delivery.',
    long: 'Our transportation solutions ensure efficient cargo movement, optimised routes, real-time shipment coordination and reliable delivery across locations — helping businesses reduce transit delays and manage logistics efficiently.',
    tags: ['FTL', 'PTL', 'Milk run', 'Route optimisation'],
    image: { src: truckImg, alt: 'Blueroute truck at a warehouse' },
  },
  {
    id: 'express', num: '02', title: 'Express Distribution', icon: 'bolt',
    short: 'Time-bound express delivery across India ensuring speed and reliability for your urgent shipments.',
    long: 'Fast transit, efficient route planning, shipment tracking and dependable last-mile delivery — so time-sensitive consignments meet critical deadlines and move smoothly from origin to destination.',
    tags: ['Time-bound', 'Pan-India', 'Last mile', 'Tracking'],
    image: { src: truckForestImg, alt: 'Blueroute truck on the highway' },
  },
  {
    id: 'warehousing', num: '03', title: 'Warehousing & Storage', icon: 'warehouse',
    short: 'Safe, secure and well-managed warehousing facilities with inventory management and order fulfilment.',
    long: 'Organised stock handling, efficient inventory control, secure storage, timely order processing and smooth distribution — helping you optimise your supply chain and keep products consistently available.',
    tags: ['Inventory', 'Fulfilment', 'Secure storage', 'Distribution'],
  },
  {
    id: 'supply-chain', num: '04', title: 'Supply Chain Solutions', icon: 'link',
    short: 'End-to-end supply chain management designed to optimise operations and reduce costs.',
    long: 'We connect procurement, transportation, warehousing, inventory and distribution, giving you better coordination and visibility while minimising disruptions and keeping goods moving reliably.',
    tags: ['End-to-end', 'Visibility', 'Cost control', 'Coordination'],
  },
  {
    id: 'value-added', num: '05', title: 'Value Added Services', icon: 'box',
    short: 'Packaging, labelling, kitting, customisation and other value-added services for diverse business needs.',
    long: 'Product preparation, order processing and shipment readiness handled by one team — improving operational efficiency, maintaining quality standards and delivering a seamless customer experience.',
    tags: ['Packaging', 'Labelling', 'Kitting', 'Customisation'],
  },
  {
    id: 'ecommerce', num: '06', title: 'E-commerce Logistics', icon: 'cart',
    short: 'Specialised solutions for e-commerce businesses with fast and reliable delivery across India.',
    long: 'From inventory to doorstep: fast order processing, flexible delivery options and reliable reverse logistics built around the pace of online retail.',
    tags: ['D2C', 'Order processing', 'Returns', 'Pan-India'],
  },
];

export const MARQUEE = [
  'Transportation Services', 'Express Distribution', 'Warehousing & Storage', 'Supply Chain Solutions',
  'Value Added Services', 'E-commerce Logistics', 'Customs Clearance', 'Air · Sea · Road · Rail',
];

export const STATS = [
  { value: 1000, suffix: '+', label: 'Shipments delivered' },
  { value: 97, suffix: '%', label: 'On-time delivery rate' },
  { value: 5, suffix: '+', label: 'Years in operation' },
  { value: 100, suffix: '+', label: 'Pincodes served' },
];

export const FEATURES: Array<{ icon: IconName; title: string; text: string }> = [
  { icon: 'team', title: 'Experienced team', text: 'Skilled professionals with deep industry knowledge and commitment.' },
  { icon: 'rupee', title: 'Cost effective', text: 'Customised solutions that optimise your logistics costs.' },
  { icon: 'shield', title: 'Safe & secure', text: 'The highest standards of safety and security for your cargo.' },
  { icon: 'clock', title: 'Timely delivery', text: 'Efficient planning and execution for on-time deliveries.' },
  { icon: 'pin', title: 'Real-time tracking', text: 'Advanced tracking systems for complete visibility of your shipments.' },
  { icon: 'headset', title: 'Customer support', text: 'A responsive support team available 24/7 for all your needs.' },
];

export const SHIP_POINTS: Array<{ icon: IconName; title: string; text: string; pos: CSSProperties }> = [
  { icon: 'globe', title: 'Pan-India & global reach', text: 'Road, rail, air and sea — one partner for every leg.', pos: { left: '8%', top: '16%' } },
  { icon: 'doc', title: 'Compliance you can trust', text: 'Customs coordination and documentation handled for you.', pos: { right: '8%', top: '16%' } },
  { icon: 'rupee', title: 'Transparent pricing', text: 'Clear quotes, no hidden costs, honest timelines.', pos: { left: '8%', bottom: '14%' } },
  { icon: 'bolt', title: 'Fast issue resolution', text: 'Real people who pick up the phone and fix it.', pos: { right: '8%', bottom: '14%' } },
];

/** Sample quotes — replace with real client testimonials. */
export const TESTIMONIALS = [
  { initials: 'OH', name: 'Operations Head', role: 'Manufacturing client · Maharashtra', quote: 'Blueroute plans every load like it is their own. Our plant-to-port movements now run on schedule, and when something changes on the road we hear it from them first.' },
  { initials: 'DR', name: 'Director', role: 'Spice exporter · Kerala', quote: 'As a first-time exporter we needed someone to walk us through documentation, customs and sea freight. Blueroute handled every step and kept us informed until delivery.' },
  { initials: 'MD', name: 'Managing Director', role: 'Trading company · Gujarat', quote: 'One team for trucking, storage and distribution has simplified our supply chain. Transparent pricing, real-time updates and genuinely responsive people.' },
];

export const STRENGTHS: Array<{ icon: IconName; title: string; text: string }> = [
  { icon: 'globe', title: 'Pan-India network', text: 'Coverage across major industrial and consumer hubs in India.' },
  { icon: 'heart', title: 'Customer focused', text: 'Tailored solutions to meet unique customer needs.' },
  { icon: 'truck', title: 'Modern fleet', text: 'Well-maintained vehicles with advanced tracking systems.' },
  { icon: 'team', title: 'Experienced team', text: 'Skilled professionals committed to delivering the best.' },
  { icon: 'chip', title: 'Technology driven', text: 'Real-time tracking, automated processes and seamless visibility.' },
];

/** Placeholder team cards — replace with real names and roles. */
export const TEAM = [
  { name: 'Director 1', role: 'Founder & Managing Director' },
  { name: 'Director 2', role: 'Managing Director' },
  { name: 'Director 3', role: 'Managing Director' },
];

export const FAQS = [
  { q: 'What services does Blueroute Logistics provide?', a: 'Blueroute Logistics delivers reliable end-to-end logistics solutions designed to keep businesses moving. Our services cover freight forwarding, transportation, customs support, warehousing, distribution and supply chain coordination.' },
  { q: 'Which industries does Blueroute Logistics serve?', a: 'We work with businesses across a wide range of industries, supporting supply chains with flexible logistics solutions tailored to different cargo requirements, timelines and operational needs.' },
  { q: 'What freight and transportation options are available?', a: 'Depending on your shipment requirements, we can support movements through air, sea, road and multimodal transport, helping you choose an efficient route for your cargo.' },
  { q: 'Can Blueroute Logistics assist with customs procedures?', a: 'Yes. Our team supports your import and export shipments with customs-related coordination and documentation, helping make the clearance process smoother and more efficient.' },
  { q: 'How is the cost of a shipment determined?', a: 'Shipment costs vary with cargo dimensions, weight, route, origin and destination, transport mode, service requirements and prevailing market conditions.' },
  { q: 'Do you provide warehousing and distribution support?', a: 'Yes. Our logistics support can include storage, inventory handling, order fulfilment and distribution, helping businesses manage their products efficiently across the supply chain.' },
  { q: 'Can you manage large, specialised or complex cargo?', a: 'Yes. We coordinate shipments with specific handling requirements — including large, heavy or operationally complex cargo — with solutions planned around each shipment’s needs.' },
  { q: 'How can I request a logistics quote?', a: 'Share your shipment details — cargo type, dimensions or weight, pickup location, destination and preferred timeline — through our enquiry form or by phone, and we will come back with the right solution.' },
];

export const MODES = [
  { img: truckImg, alt: 'Road freight', label: 'FTL, PTL & milk runs', title: 'Road' },
  { img: trainImg, alt: 'Rail freight', label: 'Long-haul container rail', title: 'Rail' },
  { img: cargoPlaneImg, alt: 'Air freight', label: 'Time-critical air cargo', title: 'Air' },
  { img: shipImg, alt: 'Sea freight', label: 'FCL & LCL ocean freight', title: 'Sea' },
];

export const GALLERY_FILTERS = ['all', 'road', 'rail', 'air', 'sea', 'warehousing'] as const;
export type GalleryFilter = (typeof GALLERY_FILTERS)[number];

export const GALLERY: Array<{ src: string; caption: string; cats: GalleryFilter[] }> = [
  { src: truckImg, caption: 'Fleet at the distribution centre', cats: ['road', 'warehousing'] },
  { src: trainImg, caption: 'Container rail', cats: ['rail'] },
  { src: truckForestImg, caption: 'Highway linehaul', cats: ['road'] },
  { src: cargoPlaneImg, caption: 'Air cargo loading', cats: ['air'] },
  { src: warehouseImg, caption: 'Warehousing & storage', cats: ['warehousing'] },
  { src: shipImg, caption: 'Ocean freight', cats: ['sea'] },
  { src: supplyChainImg, caption: 'Supply chain solutions', cats: ['warehousing'] },
  { src: ecommerceImg, caption: 'E-commerce logistics', cats: ['road'] },
  { src: valueAddedImg, caption: 'Value-added services', cats: ['warehousing'] },
];

export const COUNTRIES = [
  'India', 'United Arab Emirates', 'Singapore', 'China', 'United States', 'United Kingdom', 'Germany', 'Netherlands',
  'Saudi Arabia', 'Bangladesh', 'Sri Lanka', 'Nepal', 'Japan', 'Australia', 'Hong Kong', 'Malaysia', 'Vietnam',
  'Thailand', 'Indonesia', 'South Africa', 'Kenya', 'France', 'Italy', 'Canada',
];

/** Contact page world map (viewBox 0 0 713 350): routes out of Mumbai. */
export const MAP_ROUTES = [
  'M474.9 175.0 Q 459.9 95.8 444.9 155.8',
  'M474.9 175.0 Q 509.8 115.0 544.7 212.1',
  'M474.9 175.0 Q 531.9 80.7 588.9 140.7',
  'M474.9 175.0 Q 417.15 29.2 359.4 89.2',
  'M474.9 175.0 Q 335.85 57.2 196.8 117.2',
  'M474.9 175.0 Q 562.95 115.0 651.0 283.5',
];
export const MAP_PINS = [
  { left: 66.6, top: 50.0, hub: true }, { left: 62.4, top: 44.5 }, { left: 76.4, top: 60.6 }, { left: 82.6, top: 40.2 },
  { left: 50.4, top: 25.5 }, { left: 27.6, top: 33.5 }, { left: 91.3, top: 81.0 },
];
