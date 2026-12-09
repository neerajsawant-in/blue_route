import type { IconName } from '../components/Icon';

/** Service text. Asset-free so the build can reuse it for structured data and crawler-readable HTML; images are attached in content.ts. */
export interface ServiceText {
  id: string;
  num: string;
  title: string;
  icon: IconName;
  short: string;
  long: string;
  tags: string[];
}

export const SERVICE_TEXT: ServiceText[] = [
  {
    id: 'transport', num: '01', title: 'Truck Transportation', icon: 'truck',
    short: 'Full Truck Load (FTL), Part Truck Load (PTL) and milk-run truck transport across India for all major industries, with on-time delivery.',
    long: 'From our Navi Mumbai base, our truck transportation ensures efficient cargo movement, optimised routes, real-time shipment coordination and reliable delivery across locations — helping businesses reduce transit delays and manage logistics efficiently.',
    tags: ['FTL', 'PTL', 'Milk run', 'Route optimisation'],
  },
  {
    id: 'express', num: '02', title: 'Express Distribution', icon: 'bolt',
    short: 'Time-bound express delivery across India ensuring speed and reliability for your urgent shipments.',
    long: 'Fast transit, efficient route planning, shipment tracking and dependable last-mile delivery — so time-sensitive consignments meet critical deadlines and move smoothly from origin to destination.',
    tags: ['Time-bound', 'Pan-India', 'Last mile', 'Tracking'],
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
