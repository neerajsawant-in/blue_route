import { useRef } from 'react';
import { Seo } from '../components/Seo';
import { Split } from '../components/Split';
import { Btn } from '../components/TLink';
import { Icon, type IconName } from '../components/Icon';
import { PageHero } from '../components/Sections';
import { ContactForm } from '../components/forms/ContactForm';
import { COMPANY, MAP_PINS, MAP_ROUTES } from '../data/content';
import { usePageMotion } from '../hooks/usePageMotion';
import { mapLines, routeHero } from '../animations/scenes';
import worldMap from '../assets/img/enquiry-cargo.png';

const [phoneA, phoneB] = COMPANY.phones;
const CARDS: Array<{ icon: IconName; label: string; body: React.ReactNode }> = [
  { icon: 'phone', label: 'Help line', body: <><a href={`tel:${phoneB.tel}`}>{phoneB.short}</a> · <a href={`tel:${phoneA.tel}`}>{phoneA.short}</a></> },
  { icon: 'mail', label: 'Email', body: <a href={`mailto:${COMPANY.enquiryEmail}`}>{COMPANY.enquiryEmail}</a> },
  { icon: 'clock', label: 'Working hours', body: COMPANY.hours },
  { icon: 'pin', label: 'Corporate office', body: <a href={COMPANY.mapsUrl} target="_blank" rel="noopener">CBD Belapur, Navi Mumbai ↗</a> },
];

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  usePageMotion(ref, routeHero, mapLines);

  return (
    <div ref={ref}>
      <Seo title="Contact — Blueroute Logistics" description="Call, email or book an appointment with Blueroute Logistics, CBD Belapur, Navi Mumbai." />
      <PageHero crumb="Contact" title={<>Get <span className="accent">in touch</span></>} text="Have a question or need support? Our team is here to help — call, write, or book an appointment below." />

      <section className="section on-light" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="contact-cards" data-stagger="">
            {CARDS.map((c) => (
              <div key={c.label} className="ccard">
                <div className="ccard__ic"><Icon name={c.icon} /></div>
                <div className="label label--plain" style={{ color: 'var(--muted)' }}>{c.label}</div>
                <b>{c.body}</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section on-light">
        <div className="container form-wrap">
          <div className="sticky">
            <div className="label">Book an appointment</div>
            <Split className="h-lg" style={{ marginTop: 22 }}>Tell us about <span className="muted-word">your enquiry</span></Split>
            <p>Use the form to tell us about your enquiry and we’ll call you back to schedule an appointment. Our general response time is within one business day.</p>
          </div>
          <div><ContactForm /></div>
        </div>
      </section>

      <section className="section on-light" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="map-block on-dark">
            <div>
              <div className="label">Corporate office</div>
              <h2 className="h-lg" style={{ marginTop: 22 }}>Navi Mumbai <span className="accent">→</span> the world</h2>
              <address>{COMPANY.address}</address>
              <Btn solid href={COMPANY.mapsUrl}>Directions on Google</Btn>
            </div>
            <div className="map-block__map">
              <img src={worldMap} alt="World map" />
              <svg className="map-lines" viewBox="0 0 713 350" preserveAspectRatio="none" aria-hidden="true">
                {MAP_ROUTES.map((d) => <path key={d} d={d} />)}
              </svg>
              {MAP_PINS.map((p) => <span key={`${p.left}-${p.top}`} className={p.hub ? 'pin' : 'pin pin--sm'} style={{ left: `${p.left}%`, top: `${p.top}%` }} />)}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
