/**
 * Frequently asked questions. Asset-free so the build (vite.config.ts) can read it too: the same
 * answers appear on the page, in FAQPage structured data and in the crawler-readable HTML.
 * Answers lead with a direct one-sentence reply so search engines and AI assistants can quote them.
 */
export interface FaqEntry {
  q: string;
  a: string;
}

export const FAQS: readonly FaqEntry[] = [
  {
    q: 'Is Blueroute Logistics a truck transport company?',
    a: 'Yes. Blueroute Logistics India Pvt. Ltd. is a truck transport and logistics company based in CBD Belapur, Navi Mumbai. We run Full Truck Load (FTL), Part Truck Load (PTL) and milk-run trucking across India, alongside freight forwarding, customs clearance and warehousing.',
  },
  {
    q: 'What is the difference between FTL and PTL truck transport?',
    a: 'With Full Truck Load (FTL) a whole truck carries only your cargo, straight from pickup to delivery, which suits large or time-critical loads. With Part Truck Load (PTL) your consignment shares truck space with other loads and you pay for the space you use, which suits smaller shipments.',
  },
  {
    q: 'Which areas does Blueroute Logistics serve?',
    a: 'We are headquartered in Navi Mumbai and move freight for businesses in Mumbai, Navi Mumbai and across Maharashtra, with pan-India road routes to major industrial and consumer hubs. For import and export we also arrange sea and air freight worldwide.',
  },
  {
    q: 'How can I get a truck transport or logistics quote?',
    a: 'Fill in the enquiry form on our website or call +91 98922 72769 with your pickup location, destination, cargo type, weight or dimensions and preferred date. Our team will get back to you with a quote.',
  },
  {
    q: 'How is the cost of a shipment determined?',
    a: 'Shipment cost depends on cargo weight and dimensions, the route from origin to destination, the transport mode (FTL, PTL, rail, air or sea), any special handling and prevailing market rates.',
  },
  {
    q: 'Can I track my shipment?',
    a: 'Yes. Our vehicles use tracking systems and our team shares shipment updates from pickup to delivery, so you know where your cargo is.',
  },
  {
    q: 'Can Blueroute Logistics assist with customs clearance?',
    a: 'Yes. For import and export shipments our team coordinates customs clearance and documentation, then arranges onward truck delivery to your door.',
  },
  {
    q: 'Do you provide warehousing and distribution?',
    a: 'Yes. We offer warehousing and storage with inventory management, order fulfilment and distribution, so goods move from storage to delivery under one team.',
  },
  {
    q: 'Can you manage large, specialised or complex cargo?',
    a: 'Yes. We plan shipments with specific handling needs, including large, heavy or operationally complex cargo, around the requirements of each load.',
  },
];

/** Each page answers its own questions, so no two pages repeat the same FAQ. Home has the general list above. */
export const PAGE_FAQS: Record<string, readonly FaqEntry[]> = {
  '/': FAQS,
  '/about': [
    {
      q: 'What does Blueroute Logistics do?',
      a: 'Blueroute Logistics India Pvt. Ltd. provides truck transport, freight forwarding, customs clearance, warehousing, distribution and supply chain coordination for businesses across India and beyond.',
    },
    {
      q: 'Who are the directors of Blueroute Logistics?',
      a: 'The directors of Blueroute Logistics India Pvt. Ltd. are Shadab Shaikh, Vaibhav Kamble and Firoj Sayyad.',
    },
    {
      q: 'Where is the Blueroute Logistics office?',
      a: 'Our corporate office is at C-201, 2nd Floor, Belapur Railway Station Complex, Tower-8, CBD Belapur, Navi Mumbai, Maharashtra 400614.',
    },
  ],
  '/services': [
    {
      q: 'What logistics services does Blueroute offer?',
      a: 'We offer six services: truck transportation, express distribution, warehousing and storage, supply chain solutions, value-added services and e-commerce logistics.',
    },
    {
      q: 'What is a milk run in truck transport?',
      a: 'A milk run is a planned route where one truck makes several pickups or deliveries in a single trip instead of sending a separate truck to each stop. It suits regular, smaller loads from several locations.',
    },
    {
      q: 'What is express distribution?',
      a: 'Express distribution is time-bound delivery for urgent shipments. We plan the route for speed, track the shipment and handle last-mile delivery across India.',
    },
    {
      q: 'What do value-added logistics services include?',
      a: 'They include packaging, labelling, kitting and customisation, so your products are prepared and ready to ship under one team.',
    },
    {
      q: 'Do you handle e-commerce returns?',
      a: 'Yes. Our e-commerce logistics covers order processing, delivery across India and reverse logistics for returns.',
    },
  ],
  '/enquiry': [
    {
      q: 'What details do I need for a freight quote?',
      a: 'Share the pickup location, destination, cargo type, weight or dimensions and preferred date. The more exact the details, the more accurate the quote.',
    },
    {
      q: 'Do you handle both import and export shipments?',
      a: 'Yes. For imports we coordinate origin pickup, international freight, customs clearance and door delivery. For exports we handle documentation, customs, port handling and international freight to your buyer.',
    },
    {
      q: 'Should I choose sea freight or air freight?',
      a: 'Sea freight usually costs less and suits large or heavy cargo that is not urgent. Air freight is faster and suits urgent, light or high-value goods. Tell us your deadline and cargo size and we will suggest a route.',
    },
  ],
};
