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
            <TLink className="brand" to="/"><img src={logo} alt="Blueroute Logistics" loading="lazy" decoding="async" /><span className="brand__name">BLUEROUTE<small>Logistics India Pvt. Ltd.</small></span></TLink>
            <p>Truck transport and logistics company in Navi Mumbai — FTL &amp; PTL trucking across India, freight forwarding, customs clearance and warehousing. Reliable | Efficient | Safe | On-time.</p>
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
          <span>© {new Date().getFullYear()} {COMPANY.name}</span>
          <span>Beyond Logistics</span>
          <span>Designed and Developed by <a className="footer__credit" href="https://www.sysmacsolutions.com" target="_blank" rel="noopener">Sysmac IT Solutions</a></span>
        </div>
      </div>
    </footer>
  );
}
