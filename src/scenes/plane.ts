import { gsap } from '../lib/motion';
import { $, $$ } from '../lib/dom';

/**
 * Plane fly-over (testimonials). Sticky full-screen layer; the plane sweeps
 * left→right over ~2 viewports, "climbing" (body 1→1.3×) while its blurred
 * ground shadow shrinks (.9→.52×) and drifts away.
 */
export function initPlane(): void {
  $$('.testi').forEach((section) => {
    const plane = $('.plane', section);
    const main = plane && $('.plane__main', plane);
    const shadow = plane && $('.plane__shadow', plane);
    if (!plane || !main || !shadow) return;
    const tl = gsap.timeline({ scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: 1.2, invalidateOnRefresh: true } });
    tl.fromTo(plane, { x: () => -plane.offsetWidth * 1.1 }, { x: () => window.innerWidth + plane.offsetWidth * 0.15, ease: 'power1.inOut', duration: 1 }, 0.08)
      .fromTo(main, { scale: 1 }, { scale: 1.3, ease: 'power1.in', duration: 1 }, 0.08)
      .fromTo(shadow, { scale: 0.9, xPercent: -5, yPercent: 5, opacity: 0.34 }, { scale: 0.52, xPercent: 3, yPercent: 11, opacity: 0.2, ease: 'power1.in', duration: 1 }, 0.08);
    $$('.plane__cloud', section).forEach((c, i) => {
      tl.fromTo(c, { x: () => window.innerWidth * (1.1 + i * 0.3), opacity: 0 }, { x: () => -window.innerWidth * 0.7, opacity: 0.9, ease: 'none', duration: 0.9 }, 0.15 + i * 0.12)
        .to(c, { opacity: 0, duration: 0.15 }, '>-0.15');
    });
  });
}

/** Inner-page heroes: a plane flies a dotted route, then keeps looping it. */
export function initRouteHeroes(): void {
  $$('.phero').forEach((hero) => {
    const svg = $<SVGSVGElement>('.phero__route', hero);
    const path = svg && $<SVGPathElement>('.path-fg', svg);
    const plane = $('.phero__plane', hero);
    if (!svg || !path) return;

    const fit = (): number => {
      const w = hero.offsetWidth;
      const h = hero.offsetHeight;
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      const d = `M -80 ${h * 0.78} C ${w * 0.22} ${h * 0.9}, ${w * 0.32} ${h * 0.25}, ${w * 0.55} ${h * 0.36} S ${w * 0.82} ${h * 0.62}, ${w + 120} ${h * 0.14}`;
      $$<SVGPathElement>('path', svg).forEach((p) => p.setAttribute('d', d));
      const len = path.getTotalLength();
      $$<SVGGElement>('.n', svg).forEach((n, i) => {
        const pt = path.getPointAtLength(len * ([0.28, 0.55, 0.8][i] ?? 0));
        n.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
      });
      return len;
    };

    const len = fit();
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(path, { strokeDashoffset: 0, duration: 2.6, ease: 'power2.inOut', delay: 0.2 });
    window.addEventListener('resize', () => gsap.set(path, { strokeDasharray: fit(), strokeDashoffset: 0 }));

    if (!plane) return;
    const route = { path, align: path, alignOrigin: [0.5, 0.5] as [number, number], autoRotate: true };
    gsap.set(plane, { xPercent: -50, yPercent: -50 });
    gsap.to(plane, {
      motionPath: route, duration: 2.6, ease: 'power2.inOut', delay: 0.2,
      onComplete: () => void gsap.fromTo(plane, { motionPath: { ...route, start: 0, end: 0 } }, { motionPath: { ...route, start: 0, end: 1 }, duration: 7, ease: 'none', repeat: -1, repeatDelay: 1.2 }),
    });
  });
}
