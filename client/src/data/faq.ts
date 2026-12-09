/**
 * Frequently asked questions. Asset-free so the build (vite.config.ts) can read it too: the same
 * answers appear on the page, in FAQPage structured data and in the crawler-readable HTML.
 * Answers lead with a direct one-sentence reply so search engines and AI assistants can quote them.
 */
export const FAQS = [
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
    a: 'Fill in the enquiry form on our website or call +91 98922 72769 with your pickup location, destination, cargo type, weight or dimensions and preferred date. We usually reply with a quote within one business day.',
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
  {
    q: 'What are your working hours?',
    a: 'Our Navi Mumbai office is open Monday to Saturday, 9:00 am to 6:30 pm. You can send an enquiry through the website at any time.',
  },
] as const;
