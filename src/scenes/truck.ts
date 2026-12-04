import { gsap } from '../lib/motion';
import { $, $$ } from '../lib/dom';
import { rollWheels } from '../vehicles/truck';

interface TruckRig {
  el: HTMLElement;
  svg: SVGSVGElement;
  wheels: SVGGElement[];
}

const rig = (el: HTMLElement | null): TruckRig | null => {
  const svg = el?.querySelector<SVGSVGElement>('svg');
  return el && svg ? { el, svg, wheels: Array.from(svg.querySelectorAll<SVGGElement>('.wheel-spin')) } : null;
};

/**
 * Home: the truck drives across a pinned section as you scroll.
 * Wheel angle is derived from distance travelled, so scrolling down rolls
 * the wheels clockwise and scrolling up rolls them anticlockwise.
 */
export function initTruckScene(): void {
  $$('.truck-scene').forEach((scene) => {
    const truck = rig($('.truck-scene__truck', scene));
    const pin = $('.truck-scene__pin', scene);
    const big = $('.truck-scene__bigtext', scene);
    if (!truck || !pin || !big) return;
    const copy = $$('.truck-scene__copy > *, .truck-scene__cards > *', scene);
    const startX = (): number => -truck.el.offsetWidth - 40;

    gsap
      .timeline({
        scrollTrigger: { trigger: scene, start: 'top top', end: '+=180%', pin, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true },
      })
      .fromTo(truck.el, { x: startX }, {
        x: () => window.innerWidth + 40, ease: 'none', duration: 1,
        onUpdate: () => rollWheels(truck.svg, truck.wheels, Number(gsap.getProperty(truck.el, 'x')) - startX()),
      }, 0)
      .fromTo(big, { x: () => window.innerWidth * 0.1 }, { x: () => -(big.scrollWidth - window.innerWidth * 0.9), ease: 'none', duration: 1 }, 0)
      .from(copy, { y: 50, autoAlpha: 0, stagger: 0.04, duration: 0.25, ease: 'power2.out' }, 0.15);

    // engine idle / road vibration
    gsap.to(truck.svg, { y: -1.5, duration: 0.16, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  });
}

/** Services hero: a small truck looping along the ground line. */
export function initHeroTruck(): void {
  $$('.phero__truck').forEach((el) => {
    const truck = rig(el);
    if (!truck) return;
    const run = (): void => {
      const from = -el.offsetWidth - 20;
      gsap.fromTo(el, { x: from }, {
        x: window.innerWidth + 20, duration: 9, ease: 'none',
        onUpdate: () => rollWheels(truck.svg, truck.wheels, Number(gsap.getProperty(el, 'x')) - from),
        onComplete: () => void gsap.delayedCall(1.5, run),
      });
    };
    run();
  });
}

/** Home "why choose us": top-down truck on a road whose lane marks scroll. */
export function initRoad(): void {
  $$('.road').forEach((road) => {
    const lanes = $('.road__lanes', road);
    if (lanes) gsap.to(lanes, { backgroundPosition: '50% -2400px', ease: 'none', scrollTrigger: { trigger: road, start: 'top bottom', end: 'bottom top', scrub: true } });
    const svg = $('.road__truck svg', road);
    if (svg) gsap.to(svg, { x: 6, rotation: 0.6, duration: 1.6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  });
  $$('.feature').forEach((f) => gsap.from(f, { y: 70, autoAlpha: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: f, start: 'top 85%' } }));
}
