import { gsap, lenis, lockScroll, scrollTo } from '../lib/motion';
import { $, $$ } from '../lib/dom';

export function initHeader(): void {
  const header = $('.header');
  if (header) {
    let last = 0;
    const update = (y: number): void => {
      header.classList.toggle('is-scrolled', y > 40);
      header.classList.toggle('is-hidden', y > last && y > 400 && !document.body.classList.contains('menu-open'));
      last = y;
    };
    if (lenis) lenis.on('scroll', ({ scroll }: { scroll: number }) => update(scroll));
    else window.addEventListener('scroll', () => update(window.scrollY), { passive: true });
  }

  // rolling hover label on nav links
  $$('.nav a').forEach((a) => {
    const t = a.textContent?.trim() ?? '';
    a.innerHTML = `<span class="m"><span class="t" data-t="${t}">${t}</span></span>`;
  });

  const burger = $('.burger');
  burger?.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', String(open));
    lockScroll(open);
    if (open) gsap.fromTo('.mmenu nav a', { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, stagger: 0.05, duration: 0.8, ease: 'expo.out', delay: 0.25 });
  });

  // in-page anchors
  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
    const id = a?.getAttribute('href');
    if (!a || !id || id.length < 2) return;
    const target = $(id);
    if (!target) return;
    e.preventDefault();
    scrollTo(target, -90);
  });
}
