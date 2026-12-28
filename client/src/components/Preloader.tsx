import { useRef, useState } from 'react';
import { gsap, lockScroll, reduceMotion, useGSAP } from '../lib/motion';
import { useApp } from './AppShell';
import logo from '../assets/img/logo-light.png';

const SEEN = 'br-loaded';
// Storage throws when the browser blocks site data; the site must still start.
const seen = (): boolean => {
  try {
    return sessionStorage.getItem(SEEN) === '1';
  } catch {
    return false;
  }
};
const markSeen = (): void => {
  try {
    sessionStorage.setItem(SEEN, '1');
  } catch {
    /* shown again next load */
  }
};
const ROUTE = 'M4 30 C 120 -6, 220 52, 300 18 S 460 8, 516 20';

/** First visit in a session: a plane draws the route while the count runs to 100. */
export function Preloader() {
  const { markReady } = useApp();
  const [show, setShow] = useState(() => !reduceMotion && !seen());
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!show) {
        markReady();
        return;
      }
      const el = root.current;
      const count = el?.querySelector('.preloader__count');
      const path = el?.querySelector<SVGPathElement>('.route-line');
      const plane = el?.querySelector<SVGGElement>('.route-plane');
      if (!el || !path || !plane) return;
      lockScroll(true);
      const len = path.getTotalLength();
      path.style.strokeDasharray = path.style.strokeDashoffset = String(len);
      const state = { p: 0 };

      gsap
        .timeline({
          onComplete: () => {
            lockScroll(false);
            markSeen();
            setShow(false);
            markReady();
          },
        })
        .from('.preloader__logo', { scale: 0.6, autoAlpha: 0, duration: 0.5, ease: 'expo.out' })
        .to(state, {
          p: 1, duration: 1.1, ease: 'power2.inOut',
          onUpdate: () => {
            if (count) count.textContent = String(Math.round(state.p * 100)).padStart(3, '0');
            path.style.strokeDashoffset = String(len * (1 - state.p));
            const a = path.getPointAtLength(len * state.p);
            const b = path.getPointAtLength(Math.min(len, len * state.p + 1));
            plane.setAttribute('transform', `translate(${a.x} ${a.y}) rotate(${(Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI})`);
          },
        }, '-=.3')
        .to(el, { yPercent: -100, duration: 0.75, ease: 'expo.inOut' }, '+=.05');
    },
    { scope: root },
  );

  if (!show) return null;
  return (
    <div className="preloader" aria-hidden="true" ref={root}>
      <div className="preloader__inner">
        <img className="preloader__logo" src={logo} alt="" />
        <div className="preloader__route">
          <svg viewBox="0 0 520 40" preserveAspectRatio="none">
            <path d={ROUTE} fill="none" stroke="rgba(124,207,242,.15)" strokeWidth="1.5" strokeDasharray="2 7" />
            <path className="route-line" d={ROUTE} fill="none" stroke="#7ccff2" strokeWidth="2" />
            <g className="route-plane" transform="translate(4 30)"><path d="M10 0 L-6 -7 L-3 0 L-6 7 Z" fill="#fff" /></g>
          </svg>
        </div>
        <div className="preloader__meta"><span>Mumbai → World</span><span className="preloader__count">000</span></div>
      </div>
    </div>
  );
}
