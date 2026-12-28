import { useRef, useState, type ReactNode } from 'react';
import { PAGE_FAQS } from '../data/content';
import { gsap, ScrollTrigger, useGSAP } from '../lib/motion';
import { Split } from './Split';
import { Btn, TLink } from './TLink';
import { TruckSide } from './Truck';
import planeTop from '../assets/img/plane.webp';

interface PageHeroProps {
  crumb: string;
  title: ReactNode;
  text: string;
  action?: ReactNode;
  /** Services page: a truck drives along the ground line. */
  truck?: boolean;
}

/** Inner-page hero: dotted route with a plane flying it (see scenes.routeHero). */
export function PageHero({ crumb, title, text, action, truck }: PageHeroProps) {
  return (
    <section className="phero on-dark">
      <div className="phero__bg"><div className="phero__dots" /></div>
      <svg className="phero__route" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="routeGrad" x1="0" x2="1">
            <stop offset="0" stopColor="#2f7bff" stopOpacity="0" /><stop offset=".3" stopColor="#2f7bff" /><stop offset="1" stopColor="#7ccff2" />
          </linearGradient>
        </defs>
        <path className="path-bg" /><path className="path-fg" />
        {[0, 1, 2].map((i) => <g key={i} className="n"><circle className="node-ring" r="6" /><circle className="node" r="3.5" /></g>)}
      </svg>
      <img className="phero__plane" src={planeTop} alt="" aria-hidden="true" />
      {truck && <><div className="phero__ground" /><div className="phero__truck" aria-hidden="true"><TruckSide /></div></>}
      <div className="container">
        <div className="crumbs" data-fade=""><TLink to="/">Home</TLink><span>/</span><span>{crumb}</span></div>
        <div className="phero__row">
          <Split as="h1" className="h-xl">{title}</Split>
          <div className="phero__aside" data-fade=".15"><p>{text}</p>{action}</div>
        </div>
      </div>
    </section>
  );
}

export function Cta() {
  return (
    <section className="cta on-dark">
      <div className="cta__glow" />
      <div className="container">
        <div className="label">Secure your shipments with Blueroute</div>
        <Split className="h-display">Your next shipment <span className="accent">starts here.</span></Split>
        <div className="cta__actions" data-fade="">
          <Btn solid to="/enquiry">Get a quote</Btn>
          <Btn href="tel:+919892272769">Call 98922 72769</Btn>
        </div>
      </div>
    </section>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const answer = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (!answer.current) return;
      gsap.to(answer.current, { height: open ? 'auto' : 0, duration: 0.6, ease: 'expo.out', onComplete: () => ScrollTrigger.refresh() });
    },
    { dependencies: [open] },
  );
  return (
    <div className={open ? 'faq__item is-open' : 'faq__item'}>
      <button className="faq__q" aria-expanded={open} onClick={() => setOpen((o) => !o)}>{q}<span className="faq__plus" /></button>
      <div className="faq__a" ref={answer}><p>{a}</p></div>
    </div>
  );
}

export function Faq({ page }: { page: string }) {
  return (
    <section className="section section--white on-light">
      <div className="container faq-wrap">
        <div className="sticky">
          <div className="label">F.A.Q</div>
          <Split className="h-lg" style={{ marginTop: 22 }}>Questions, <span className="muted-word">answered.</span></Split>
          <p>Still have questions? Our team is here to help you.</p>
          <Btn solid to="/contact">Contact us now</Btn>
        </div>
        <div className="faq">{PAGE_FAQS[page]?.map((f) => <FaqItem key={f.q} {...f} />)}</div>
      </div>
    </section>
  );
}
