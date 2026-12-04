import { gsap, reduceMotion } from '../lib/motion';
import { $, $$ } from '../lib/dom';
import { rollWheels } from '../components/Truck';

/*
 * Scroll-driven scenes. Every function is scoped to a page root and is called
 * from usePageMotion inside a gsap.context, so tweens, pins and ScrollTriggers
 * are reverted automatically when the route changes. Functions that add DOM
 * listeners return their own cleanup.
 */

type Cleanup = () => void;

/** `el` moves across the screen; `photo` is the truck image wrapper holding the rim overlays. */
interface TruckRig { el: HTMLElement; photo: HTMLElement; wheels: HTMLElement[] }
const rig = (el: HTMLElement | null): TruckRig | null => {
  const photo = el?.querySelector<HTMLElement>('.truck-photo');
  return el && photo ? { el, photo, wheels: $$('.wheel-spin', photo) } : null;
};

/**
 * Home: the truck drives across a pinned section as you scroll. Wheel angle
 * comes from distance travelled, so scrolling down rolls the wheels clockwise
 * and scrolling up rolls them anticlockwise.
 */
export function truckScene(root: HTMLElement): void {
  $$('.truck-scene', root).forEach((scene) => {
    const truck = rig($('.truck-scene__truck', scene));
    const pin = $('.truck-scene__pin', scene);
    const big = $('.truck-scene__bigtext', scene);
    if (!truck || !pin || !big) return;
    const copy = $$('.truck-scene__copy > *, .truck-scene__cards > *', scene);
    const startX = (): number => -truck.el.offsetWidth - 40;

    gsap
      .timeline({ scrollTrigger: { trigger: scene, start: 'top top', end: '+=180%', pin, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true } })
      .fromTo(truck.el, { x: startX }, {
        x: () => window.innerWidth + 40, ease: 'none', duration: 1,
        onUpdate: () => rollWheels(truck.photo, truck.wheels, Number(gsap.getProperty(truck.el, 'x')) - startX()),
      }, 0)
      .fromTo(big, { x: () => window.innerWidth * 0.1 }, { x: () => -(big.scrollWidth - window.innerWidth * 0.9), ease: 'none', duration: 1 }, 0)
      .from(copy, { y: 50, autoAlpha: 0, stagger: 0.04, duration: 0.25, ease: 'power2.out' }, 0.15);

    gsap.to(truck.photo, { y: -1, duration: 0.16, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  });
}

/** Services hero: a small truck looping along the ground line. */
export function heroTruck(root: HTMLElement): void {
  $$('.phero__truck', root).forEach((el) => {
    const truck = rig(el);
    if (!truck) return;
    const from = (): number => -el.offsetWidth - 20;
    gsap.fromTo(el, { x: from }, {
      x: () => window.innerWidth + 20, duration: 9, ease: 'none', repeat: -1, repeatDelay: 1.5,
      onUpdate: () => rollWheels(truck.photo, truck.wheels, Number(gsap.getProperty(el, 'x')) - from()),
    });
  });
}

/** Home "why choose us": top-down truck on a road whose lane marks scroll. */
export function road(root: HTMLElement): void {
  $$('.road', root).forEach((r) => {
    const lanes = $('.road__lanes', r);
    if (lanes) gsap.to(lanes, { backgroundPosition: '50% -2400px', ease: 'none', scrollTrigger: { trigger: r, start: 'top bottom', end: 'bottom top', scrub: true } });
    const truck = $('.road__truck img', r);
    if (truck) gsap.to(truck, { x: 6, rotation: 0.6, duration: 1.6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  });
  $$('.feature', root).forEach((f) => gsap.from(f, { y: 70, autoAlpha: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: f, start: 'top 85%' } }));
}

/** Home: container ship from above. Never scaled above 1.08× so it stays sharp. */
export function ship(root: HTMLElement): void {
  $$('.ship-scene', root).forEach((scene) => {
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

/**
 * Testimonials. The stage pins for ~1.6 viewports while the plane sweeps
 * left→right, "climbing" (body 1→1.25×) as its blurred ground shadow shrinks
 * and drifts. The heading is hidden until the plane passes: its clip edge
 * follows the plane's centre, so the words appear in the plane's wake.
 * After the stage, the testimonial cards rise in one after another.
 */
export function plane(root: HTMLElement): void {
  $$('.testi', root).forEach((section) => {
    const stage = $('.testi__stage', section);
    const p = $('.plane', section);
    const main = p && $('.plane__main', p);
    const shadow = p && $('.plane__shadow', p);
    const reveal = $('.testi__reveal', section);
    if (!stage || !p || !main || !shadow || !reveal) return;

    if (!reduceMotion) {
      // Clip everything to the right of the plane's centre (negative insets keep descenders/overflow visible).
      const uncover = (): void => {
        const edge = Number(gsap.getProperty(p, 'x')) + p.offsetWidth * 0.5;
        const r = reveal.getBoundingClientRect();
        const hidden = Math.min(r.width, Math.max(0, r.right - edge));
        reveal.style.clipPath = hidden >= r.width ? 'inset(0 100% 0 0)' : `inset(-30% ${hidden}px -30% -30%)`;
      };

      const tl = gsap.timeline({
        scrollTrigger: { trigger: stage, start: 'top top', end: '+=160%', pin: true, scrub: 1.2, anticipatePin: 1, invalidateOnRefresh: true },
      });
      tl.fromTo(p, { x: () => -p.offsetWidth * 1.05 }, { x: () => window.innerWidth + p.offsetWidth * 0.1, ease: 'none', duration: 1, onUpdate: uncover }, 0)
        .fromTo(main, { scale: 1 }, { scale: 1.25, ease: 'power1.in', duration: 1 }, 0)
        .fromTo(shadow, { scale: 0.9, xPercent: -5, yPercent: 5, opacity: 0.34 }, { scale: 0.52, xPercent: 3, yPercent: 11, opacity: 0.2, ease: 'power1.in', duration: 1 }, 0)
        .fromTo(reveal, { x: -28 }, { x: 0, ease: 'power2.out', duration: 0.9 }, 0.15)
        .to({}, { duration: 0.15 }); // brief hold with the heading fully visible before unpinning
      $$('.plane__cloud', section).forEach((c, i) => {
        tl.fromTo(c, { x: () => window.innerWidth * (1.1 + i * 0.3), opacity: 0 }, { x: () => -window.innerWidth * 0.7, opacity: 0.9, ease: 'none', duration: 0.9 }, 0.05 + i * 0.12)
          .to(c, { opacity: 0, duration: 0.15 }, '>-0.15');
      });
      uncover();
    }

    const cards = $$('.tcard', section);
    if (cards.length && !reduceMotion) {
      gsap.fromTo(cards, { y: 90, autoAlpha: 0, rotate: (i) => (i - 1) * 1.5 }, {
        y: 0, autoAlpha: 1, rotate: 0, duration: 1.2, ease: 'expo.out', stagger: 0.14,
        clearProps: 'transform', // hand transforms back to CSS for the hover lift
        scrollTrigger: { trigger: $('.testi__grid', section) ?? section, start: 'top 85%' },
      });
    }
  });
}

/** Inner-page heroes: a plane flies a dotted route, then keeps looping it. */
export function routeHero(root: HTMLElement): Cleanup {
  const offs: Cleanup[] = [];
  $$('.phero', root).forEach((hero) => {
    const svg = $<SVGSVGElement>('.phero__route', hero);
    const path = svg && $<SVGPathElement>('.path-fg', svg);
    const planeEl = $('.phero__plane', hero);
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
    const onResize = (): void => void gsap.set(path, { strokeDasharray: fit(), strokeDashoffset: 0 });
    window.addEventListener('resize', onResize);
    offs.push(() => window.removeEventListener('resize', onResize));

    if (!planeEl) return;
    const route = { path, align: path, alignOrigin: [0.5, 0.5] as [number, number], autoRotate: true };
    gsap.set(planeEl, { xPercent: -50, yPercent: -50 });
    gsap.timeline({ delay: 0.2 })
      .to(planeEl, { motionPath: route, duration: 2.6, ease: 'power2.inOut' })
      .add(gsap.fromTo(planeEl, { motionPath: { ...route, start: 0, end: 0 } }, { motionPath: { ...route, start: 0, end: 1 }, duration: 7, ease: 'none', repeat: -1, repeatDelay: 1.2 }), '+=0');
  });
  return () => offs.forEach((off) => off());
}

/** Services: horizontal scroll through transport modes (desktop only). */
export function modes(root: HTMLElement): void {
  const section = $('.modes', root);
  const track = section && $('.modes__track', section);
  if (!section || !track || !window.matchMedia('(min-width: 901px)').matches) return;
  gsap.to(track, {
    x: () => -(track.scrollWidth - window.innerWidth + 60), ease: 'none',
    scrollTrigger: { trigger: section, start: 'top top', end: () => `+=${track.scrollWidth - window.innerWidth}`, pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 },
  });
}

/** Contact: routes out of Mumbai draw in on the world map. */
export function mapLines(root: HTMLElement): void {
  $$<SVGPathElement>('.map-lines path', root).forEach((p, i) => {
    const len = p.getTotalLength();
    gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, {
      strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut', delay: i * 0.15,
      scrollTrigger: { trigger: p.closest('.map-block') ?? p, start: 'top 70%' },
    });
  });
}
