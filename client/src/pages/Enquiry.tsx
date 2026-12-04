import { useLayoutEffect, useRef, useState } from 'react';
import { Seo } from '../components/Seo';
import { Split } from '../components/Split';
import { Btn } from '../components/TLink';
import { Faq, PageHero } from '../components/Sections';
import { EnquiryForm, type TradeType } from '../components/forms/EnquiryForm';
import { usePageMotion } from '../hooks/usePageMotion';
import { routeHero } from '../animations/scenes';
import { gsap, useGSAP } from '../lib/motion';
import planeTop from '../assets/img/plane.webp';

const COPY: Record<TradeType, string> = {
  Import: 'Bringing goods into India? We coordinate pickup at origin, international freight, customs clearance and delivery to your door.',
  Export: 'Shipping from India to the world? We handle export documentation, customs, port handling and international freight to your buyer.',
};
const TYPES: TradeType[] = ['Import', 'Export'];

/** Import / Export switch with a sliding pill. */
function Segmented({ value, onChange }: { value: TradeType; onChange: (v: TradeType) => void }) {
  const pill = useRef<HTMLSpanElement>(null);
  const buttons = useRef<Record<string, HTMLButtonElement | null>>({});
  useLayoutEffect(() => {
    const place = (): void => {
      const b = buttons.current[value];
      if (b && pill.current) {
        pill.current.style.width = `${b.offsetWidth}px`;
        pill.current.style.transform = `translateX(${b.offsetLeft - 5}px)`;
      }
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [value]);
  return (
    <div className="seg" role="radiogroup" aria-label="Shipment type">
      <span className="seg__pill" ref={pill} />
      {TYPES.map((t) => (
        <button key={t} type="button" role="radio" aria-checked={t === value} className={t === value ? 'is-active' : undefined} ref={(el) => void (buttons.current[t] = el)} onClick={() => onChange(t)}>{t}</button>
      ))}
    </div>
  );
}

export default function Enquiry() {
  const ref = useRef<HTMLDivElement>(null);
  usePageMotion(ref, routeHero);
  const [type, setType] = useState<TradeType>('Import');
  const copy = useRef<HTMLParagraphElement>(null);
  useGSAP(() => void gsap.from(copy.current, { autoAlpha: 0, y: 8, duration: 0.4 }), { dependencies: [type], revertOnUpdate: false });

  return (
    <div ref={ref}>
      <Seo title="Import / Export enquiry — Blueroute Logistics" description="Request an import or export quote from Blueroute Logistics: freight, customs clearance and delivery." />
      <PageHero
        crumb="Import / Export Enquiry"
        title={<>Your next shipment <span className="accent">starts here</span></>}
        text="From first-time importers to established global businesses, Blueroute makes international trade simpler with reliable import and export logistics."
        action={<Btn solid href="#enquiry-form">Start enquiry</Btn>}
      />

      <section className="section on-light" id="enquiry-form">
        <div className="container form-wrap">
          <div className="sticky">
            <div className="label">Tell us about your shipment</div>
            <Split className="h-lg" style={{ margin: '22px 0 28px' }}>Request a <span className="muted-word">quote</span></Split>
            <Segmented value={type} onChange={setType} />
            <p key={type} ref={copy}>{COPY[type]}</p>
            <div className="enq-art"><img src={planeTop} alt="" aria-hidden="true" /></div>
          </div>
          <div><EnquiryForm type={type} /></div>
        </div>
      </section>

      <Faq />
    </div>
  );
}
