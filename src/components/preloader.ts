import { gsap, lockScroll, markReady, reduceMotion } from '../lib/motion';
import { $, $$ } from '../lib/dom';

const LOADED = 'br-loaded';
const TRANSITION = 'br-transition';

/** First visit: route-line preloader. Later navigations: curtain reveal. */
export function initPreloader(): void {
  const preloader = $('.preloader');
  const bars = $$('.curtain span');
  const fromTransition = sessionStorage.getItem(TRANSITION) === '1';
  sessionStorage.removeItem(TRANSITION);

  if (preloader && sessionStorage.getItem(LOADED) !== '1' && !reduceMotion) {
    runLoader(preloader);
    return;
  }
  preloader?.remove();
  if (bars.length && fromTransition && !reduceMotion) {
    gsap.set(bars, { scaleY: 1, transformOrigin: 'top' });
    gsap.to(bars, { scaleY: 0, duration: 0.8, ease: 'expo.inOut', stagger: 0.06, delay: 0.05, onStart: () => void setTimeout(markReady, 200) });
  } else requestAnimationFrame(markReady);
}

function runLoader(preloader: HTMLElement): void {
  lockScroll(true);
  const count = $('.preloader__count', preloader);
  const path = $<SVGPathElement>('.route-line', preloader);
  const plane = $<SVGGElement>('.route-plane', preloader);
  const len = path?.getTotalLength() ?? 0;
  if (path) path.style.strokeDasharray = path.style.strokeDashoffset = String(len);
  const state = { p: 0 };

  gsap
    .timeline({
      onComplete: () => {
        preloader.remove();
        lockScroll(false);
        sessionStorage.setItem(LOADED, '1');
        markReady();
      },
    })
    .from('.preloader__logo', { scale: 0.6, autoAlpha: 0, duration: 0.8, ease: 'expo.out' })
    .to(state, {
      p: 1,
      duration: 1.7,
      ease: 'power2.inOut',
      onUpdate: () => {
        if (count) count.textContent = String(Math.round(state.p * 100)).padStart(3, '0');
        if (!path || !plane) return;
        path.style.strokeDashoffset = String(len * (1 - state.p));
        const a = path.getPointAtLength(len * state.p);
        const b = path.getPointAtLength(Math.min(len, len * state.p + 1));
        plane.setAttribute('transform', `translate(${a.x} ${a.y}) rotate(${(Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI})`);
      },
    }, '-=.3')
    .to(preloader, { yPercent: -100, duration: 1, ease: 'expo.inOut' }, '+=.15');
}

/** Curtain wipe between internal pages. */
export function initPageTransitions(): void {
  const bars = $$('.curtain span');
  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a');
    if (!a || !bars.length || reduceMotion) return;
    const href = a.getAttribute('href') ?? '';
    if (!href || href.startsWith('#') || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (/^(mailto:|tel:|https?:)/.test(href)) return;
    e.preventDefault();
    document.body.classList.remove('menu-open');
    sessionStorage.setItem(TRANSITION, '1');
    gsap.set(bars, { transformOrigin: 'bottom' });
    gsap.to(bars, { scaleY: 1, duration: 0.7, ease: 'expo.inOut', stagger: 0.06, onComplete: () => void (window.location.href = href) });
  });
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) gsap.set(bars, { scaleY: 0 });
  });
}
