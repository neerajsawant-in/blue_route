import { gsap } from '../lib/motion';
import { $, $$ } from '../lib/dom';

/** Services: horizontal scroll through transport modes (desktop only). */
export function initModes(): void {
  gsap.matchMedia().add('(min-width: 901px)', () => {
    $$('.modes').forEach((section) => {
      const track = $('.modes__track', section);
      if (!track) return;
      gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth + 60), ease: 'none',
        scrollTrigger: { trigger: section, start: 'top top', end: () => `+=${track.scrollWidth - window.innerWidth}`, pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 },
      });
    });
  });
}

/** Contact: routes out of Mumbai draw in on the world map. */
export function initMapLines(): void {
  $$<SVGPathElement>('.map-lines path').forEach((p, i) => {
    const len = p.getTotalLength();
    gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, {
      strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut', delay: i * 0.15,
      scrollTrigger: { trigger: p.closest('.map-block') ?? p, start: 'top 70%' },
    });
  });
}

export function initFooter(): void {
  const mega = $('.footer__mega');
  if (mega) gsap.from(mega, { yPercent: 40, opacity: 0, ease: 'none', scrollTrigger: { trigger: mega, start: 'top bottom', end: 'bottom bottom', scrub: true } });
  $$('[data-year]').forEach((el) => (el.textContent = String(new Date().getFullYear())));
}
