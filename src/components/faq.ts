import { gsap, ScrollTrigger } from '../lib/motion';
import { $, $$ } from '../lib/dom';

export function initFaq(): void {
  $$('.faq__item').forEach((item) => {
    const q = $('.faq__q', item);
    const a = $('.faq__a', item);
    if (!q || !a) return;
    q.addEventListener('click', () => {
      const open = item.classList.toggle('is-open');
      q.setAttribute('aria-expanded', String(open));
      gsap.to(a, { height: open ? 'auto' : 0, duration: 0.6, ease: 'expo.out', onComplete: () => ScrollTrigger.refresh() });
    });
  });
}
