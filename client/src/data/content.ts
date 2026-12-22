import type { IconName } from '../components/Icon';
import type { CSSProperties } from 'react';
import { SERVICE_TEXT, type ServiceText } from './services';
import truckImg from '../assets/img/truck.jpg';
import truckBridgeImg from '../assets/img/truck-bridge.jpg';
import trainImg from '../assets/img/train.jpg';
import cargoPlaneImg from '../assets/img/cargo-plane.jpg';
import shipImg from '../assets/img/ship.webp';
import svcWarehousingImg from '../assets/img/svc-warehousing.jpg';
import svcSupplyChainImg from '../assets/img/svc-supply-chain.jpg';
import svcValueAddedImg from '../assets/img/svc-value-added.jpg';
import svcEcommerceImg from '../assets/img/svc-ecommerce.jpg';
import shadabImg from '../assets/img/shadab-shaikh.jpg';
import vaibhavImg from '../assets/img/vaibhav-kamble.jpg';
import firojImg from '../assets/img/firoj-sayyad.jpg';

export { COMPANY } from './company';

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/enquiry', label: 'Import / Export' },
  { to: '/contact', label: 'Contact' },
] as const;

export type Service = ServiceText & { image?: { src: string; alt: string } };

const SERVICE_IMAGES: Record<string, Service['image']> = {
  'transport': { src: truckImg, alt: 'Blueroute Logistics truck at a warehouse' },
  'express': { src: truckBridgeImg, alt: 'Truck crossing a bridge at sunset' },
  'warehousing': { src: svcWarehousingImg, alt: 'Trailers and containers lined up at warehouse loading docks' },
  'supply-chain': { src: svcSupplyChainImg, alt: 'Global supply chain map linking truck, rail, air and sea freight' },
  'value-added': { src: svcValueAddedImg, alt: 'Hand turning a dial labelled value up to max' },
  'ecommerce': { src: svcEcommerceImg, alt: 'Warehouse manager tracking orders on a tablet dashboard' },
};

export const SERVICES: Service[] = SERVICE_TEXT.map((s) => ({ ...s, image: SERVICE_IMAGES[s.id] }));

export const MARQUEE = [
  'Truck Transportation', 'Express Distribution', 'Warehousing & Storage', 'Supply Chain Solutions',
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

export const TEAM = [
  { name: 'Shadab Shaikh', role: 'Director', photo: shadabImg },
  { name: 'Vaibhav Kamble', role: 'Director', photo: vaibhavImg },
  { name: 'Firoj Sayyad', role: 'Director', photo: firojImg },
];

export { FAQS } from './faq';

export const MODES = [
  { img: truckImg, alt: 'Road freight', label: 'FTL, PTL & milk runs', title: 'Road' },
  { img: trainImg, alt: 'Rail freight', label: 'Long-haul container rail', title: 'Rail' },
  { img: cargoPlaneImg, alt: 'Air freight', label: 'Time-critical air cargo', title: 'Air' },
  { img: shipImg, alt: 'Sea freight', label: 'FCL & LCL ocean freight', title: 'Sea' },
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
