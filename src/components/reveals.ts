import { gsap, reduceMotion } from '../lib/motion';
import { $$ } from '../lib/dom';
import { splitWords } from '../lib/split';

const inHero = (el: Element): boolean => !!el.closest('.hero, .phero');

export function initReveals(): void {
  if (reduceMotion) {
    $$('[data-split]').forEach((el) => el.classList.add('is-split'));
    return;
  }

  $$('[data-split]').forEach((el) => {
    const words = splitWords(el);
    gsap.set(words, { yPercent: 115 });
    gsap.to(words, {
      yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: 0.045, delay: inHero(el) ? 0.1 : 0,
      scrollTrigger: inHero(el) ? undefined : { trigger: el, start: 'top 88%' },
    });
  });

  $$('[data-fade]').forEach((el) => {
    const d = Number(el.dataset.fade) || 0;
    gsap.to(el, {
      opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', delay: inHero(el) ? 0.5 + d : d,
      scrollTrigger: inHero(el) ? undefined : { trigger: el, start: 'top 90%' },
    });
  });

  $$('[data-scrub-words]').forEach((el) => {
    gsap.to(splitWords(el, false), {
      color: '#0a1024', stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
    });
  });

  $$('[data-parallax]').forEach((wrap) => {
    const img = wrap.querySelector('img');
    if (img) gsap.fromTo(img, { yPercent: -9 }, { yPercent: 9, ease: 'none', scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  $$('.img-reveal, .svc-row__media').forEach((el) => {
    gsap.fromTo(el, { clipPath: 'inset(12% 12% 12% 12% round 18px)' }, { clipPath: 'inset(0% 0% 0% 0% round 14px)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
  });

  $$('[data-count]').forEach((el) => {
    const o = { v: 0 };
    gsap.to(o, {
      v: Number(el.dataset.count), duration: 2.2, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%' },
      onUpdate: () => void (el.textContent = Math.round(o.v).toLocaleString('en-IN')),
    });
  });

  $$('[data-stagger]').forEach((group) => {
    gsap.from(group.children, { y: 60, autoAlpha: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: group, start: 'top 85%' } });
  });
}
