import { gsap } from '../lib/motion';
import { $, $$ } from '../lib/dom';

/**
 * Home: container ship seen from above, sailing left→right as you scroll.
 * The photo is never scaled above ~1.08× so it stays sharp.
 */
export function initShip(): void {
  $$('.ship-scene').forEach((scene) => {
    const img = $('.ship-scene__img img', scene);
    const title = $('.ship-scene__title', scene);
    const points = $$('.ship-pt', scene);
    if (!img || !title) return;
    gsap.set(points, { y: 40 });
    gsap
      .timeline({ scrollTrigger: { trigger: scene, start: 'top top', end: 'bottom bottom', scrub: 1 } })
      .fromTo(img, { scale: 1.08, xPercent: -3 }, { scale: 1, xPercent: 3, ease: 'none', duration: 1 }, 0)
      .fromTo(title, { scale: 0.9, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.25 }, 0.05)
      .to(title, { autoAlpha: 0, y: -60, duration: 0.2 }, 0.5)
      .to(points, { autoAlpha: 1, y: 0, stagger: 0.06, duration: 0.2 }, 0.55);
  });
}
