import { gsap, reduceMotion } from '../lib/motion';
import { $$, canHover } from '../lib/dom';

const inHero = (el: Element): boolean => !!el.closest('.hero, .phero');

/**
 * Scroll reveals for everything inside `root`. Words are already split by the
 * <Split> component, so this only animates. Runs inside a gsap.context
 * (useGSAP), which reverts every tween and ScrollTrigger on unmount.
 */
export function initReveals(root: HTMLElement): void {
  if (reduceMotion) {
    $$('[data-split]', root).forEach((el) => el.classList.add('is-split'));
    return;
  }

  $$('[data-split]', root).forEach((el) => {
    const words = $$('.w', el);
    // fromTo with explicit y:0 so a transform cached by an earlier (StrictMode) run can't leak in.
    gsap.fromTo(words, { y: 0, yPercent: 115 }, {
      y: 0, yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: 0.045, delay: inHero(el) ? 0.1 : 0,
      scrollTrigger: inHero(el) ? undefined : { trigger: el, start: 'top 88%' },
    });
    el.classList.add('is-split');
  });

  $$('[data-fade]', root).forEach((el) => {
    const d = Number(el.dataset.fade) || 0;
    gsap.to(el, {
      opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', delay: inHero(el) ? 0.5 + d : d,
      scrollTrigger: inHero(el) ? undefined : { trigger: el, start: 'top 90%' },
    });
  });

  $$('[data-scrub-words]', root).forEach((el) => {
    gsap.to($$('.w', el), {
      color: '#0a1024', stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
    });
  });

  $$('[data-parallax]', root).forEach((wrap) => {
    const img = wrap.querySelector('img');
    if (img) gsap.fromTo(img, { yPercent: -9 }, { yPercent: 9, ease: 'none', scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  $$('.img-reveal, .svc-row__media', root).forEach((el) => {
    gsap.fromTo(el, { clipPath: 'inset(12% 12% 12% 12% round 18px)' }, { clipPath: 'inset(0% 0% 0% 0% round 14px)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
  });

  $$('[data-count]', root).forEach((el) => {
    const o = { v: 0 };
    gsap.to(o, {
      v: Number(el.dataset.count), duration: 2.2, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%' },
      onUpdate: () => void (el.textContent = Math.round(o.v).toLocaleString('en-IN')),
    });
  });

  $$('[data-stagger]', root).forEach((group) => {
    gsap.from(group.children, { y: 60, autoAlpha: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: group, start: 'top 85%' } });
  });
}

/** Buttons drift toward the pointer. Returns a cleanup that removes listeners. */
export function initMagnetic(root: HTMLElement): () => void {
  if (!canHover() || reduceMotion) return () => {};
  const offs: Array<() => void> = [];
  $$('.btn, .socials a, .svc__go', root).forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1,.4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1,.4)' });
    const move = (e: MouseEvent): void => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.25);
      yTo((e.clientY - r.top - r.height / 2) * 0.35);
    };
    const leave = (): void => {
      xTo(0);
      yTo(0);
    };
    el.addEventListener('mousemove', move);
    el.addEventListener('mouseleave', leave);
    offs.push(() => {
      el.removeEventListener('mousemove', move);
      el.removeEventListener('mouseleave', leave);
    });
  });
  return () => offs.forEach((off) => off());
}
