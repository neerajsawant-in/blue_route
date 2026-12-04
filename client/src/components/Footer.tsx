import { useRef } from 'react';
import { COMPANY, NAV, SERVICES } from '../data/content';
import { gsap, useGSAP } from '../lib/motion';
import { TLink } from './TLink';
import logo from '../assets/img/logo.png';

export function Footer() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // refreshPriority -1: measured after each page's pins are in place.
      gsap.from('.footer__mega', { yPercent: 40, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.footer__mega', start: 'top bottom', end: 'bottom bottom', scrub: true, refreshPriority: -1 } });
    },
    { scope: ref },
  );

  return (
    <footer className="footer on-dark" ref={ref}>
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <TLink className="brand" to="/"><img src={logo} alt="Blueroute Logistics" /><span className="brand__name">BLUEROUTE<small>Logistics India Pvt. Ltd.</small></span></TLink>
            <p>Delivering excellence across every route. Reliable | Efficient | Safe | On-time.</p>
            <div className="socials">
              <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5z" fill="currentColor" /></svg></a>
              <a href="#" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><path d="M4 9h4v12H4zM6 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h4v1.7c.6-1 1.9-2 3.8-2 3.6 0 4.2 2.4 4.2 5.4V21h-4v-6c0-1.4 0-3.2-2-3.2s-2.2 1.5-2.2 3.1V21H10z" fill="currentColor" /></svg></a>
              <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg></a>
            </div>
          </div>
          <div><h4>Company</h4><ul>{NAV.map((n) => <li key={n.to}><TLink to={n.to}>{n.label}</TLink></li>)}</ul></div>
          <div><h4>Services</h4><ul>{SERVICES.map((s) => <li key={s.id}><TLink to={`/services#${s.id}`}>{s.title}</TLink></li>)}</ul></div>
          <div className="footer__contact">
            <h4>Corporate office</h4>
            <ul>
              <li>{COMPANY.address}</li>
              <li><a href={COMPANY.mapsUrl} target="_blank" rel="noopener">Directions on Google Maps ↗</a></li>
              <li><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
              <li>{COMPANY.phones.map((p, i) => <span key={p.tel}>{i > 0 && ' · '}<a href={`tel:${p.tel}`}>{p.label}</a></span>)}</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer__mega" aria-hidden="true">BLUEROUTE</div>
      <div className="footer__bar">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap' }}>
          <span>© {new Date().getFullYear()} {COMPANY.name}</span><span>Beyond Logistics</span>
        </div>
      </div>
    </footer>
  );
}
