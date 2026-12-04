import { gsap, lockScroll, ScrollTrigger } from '../lib/motion';
import { $, $$ } from '../lib/dom';

export function initGallery(): void {
  const filters = $$<HTMLButtonElement>('.filter');
  const items = $$('.gitem');
  filters.forEach((f) =>
    f.addEventListener('click', () => {
      filters.forEach((x) => x.classList.toggle('is-active', x === f));
      const cat = f.dataset.filter ?? 'all';
      gsap.to(items, {
        autoAlpha: 0, scale: 0.96, duration: 0.25,
        onComplete: () => {
          items.forEach((it) => it.classList.toggle('is-hidden', cat !== 'all' && !(it.dataset.cat ?? '').includes(cat)));
          gsap.to(items.filter((i) => !i.classList.contains('is-hidden')), { autoAlpha: 1, scale: 1, duration: 0.6, stagger: 0.05, ease: 'expo.out' });
          ScrollTrigger.refresh();
        },
      });
    }),
  );

  const lb = $('.lightbox');
  const img = lb && $<HTMLImageElement>('img', lb);
  const cap = lb && $('.lightbox__cap', lb);
  if (!lb || !img || !cap) return;

  let idx = 0;
  const visible = (): HTMLElement[] => items.filter((i) => !i.classList.contains('is-hidden'));
  const show = (i: number): void => {
    const list = visible();
    idx = (i + list.length) % list.length;
    const src = list[idx]?.querySelector('img');
    if (!src) return;
    img.src = src.src;
    img.alt = src.alt;
    cap.textContent = list[idx]?.querySelector('figcaption span')?.textContent ?? '';
    gsap.fromTo(img, { scale: 0.94, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.6, ease: 'expo.out' });
  };
  const close = (): void => {
    lb.classList.remove('is-open');
    lockScroll(false);
  };
  items.forEach((it) =>
    it.addEventListener('click', () => {
      lb.classList.add('is-open');
      lockScroll(true);
      show(visible().indexOf(it));
    }),
  );
  $('.lightbox__close', lb)?.addEventListener('click', close);
  $('.lightbox__prev', lb)?.addEventListener('click', () => show(idx - 1));
  $('.lightbox__next', lb)?.addEventListener('click', () => show(idx + 1));
  lb.addEventListener('click', (e) => e.target === lb && close());
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') show(idx + 1);
    if (e.key === 'ArrowLeft') show(idx - 1);
  });
}
