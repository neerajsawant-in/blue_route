import { useCallback, useEffect, useRef, useState } from 'react';
import { Seo } from '../components/Seo';
import { Cta, PageHero } from '../components/Sections';
import { GALLERY, GALLERY_FILTERS, type GalleryFilter } from '../data/content';
import { usePageMotion } from '../hooks/usePageMotion';
import { routeHero } from '../animations/scenes';
import { gsap, lockScroll, ScrollTrigger, useGSAP } from '../lib/motion';

export default function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  usePageMotion(ref, routeHero);

  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const lbImg = useRef<HTMLImageElement>(null);
  const items = GALLERY.filter((g) => filter === 'all' || g.cats.includes(filter));
  const current = lightbox === null ? null : items[lightbox];

  // Re-filtered items fade/scale in.
  useGSAP(
    () => {
      if (!grid.current) return;
      gsap.fromTo(grid.current.children, { autoAlpha: 0, scale: 0.96 }, { autoAlpha: 1, scale: 1, duration: 0.6, stagger: 0.05, ease: 'expo.out', onComplete: () => ScrollTrigger.refresh() });
    },
    { dependencies: [filter], revertOnUpdate: false },
  );

  useGSAP(
    () => {
      if (lbImg.current) gsap.fromTo(lbImg.current, { scale: 0.94, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.6, ease: 'expo.out' });
    },
    { dependencies: [lightbox] },
  );

  const step = useCallback((d: number) => setLightbox((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);
  const close = useCallback(() => setLightbox(null), []);

  useEffect(() => {
    if (lightbox === null) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      lockScroll(false);
    };
  }, [lightbox, close, step]);

  return (
    <div ref={ref}>
      <Seo title="Gallery — Blueroute Logistics" description="Fleet, facilities and freight from Blueroute Logistics." />
      <PageHero
        crumb="Gallery"
        title={<>Moments <span className="accent">on the move</span></>}
        text="A look at the fleet, facilities and freight that keep our customers’ supply chains running."
      />

      <section className="section on-light">
        <div className="container">
          <div className="filters">
            {GALLERY_FILTERS.map((f) => (
              <button key={f} className={f === filter ? 'filter is-active' : 'filter'} onClick={() => setFilter(f)}>
                {f === 'all' ? 'All' : f[0]?.toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <div className="masonry" ref={grid}>
            {items.map((g, i) => (
              <figure key={g.caption} className="gitem" onClick={() => setLightbox(i)}>
                <img src={g.src} alt={g.caption} loading="lazy" />
                <figcaption><span>{g.caption}</span><span className="label label--plain">{g.cats[0]}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <div className={current ? 'lightbox is-open' : 'lightbox'} role="dialog" aria-label="Image viewer" onClick={(e) => e.target === e.currentTarget && close()}>
        <button className="lightbox__btn lightbox__close" aria-label="Close" onClick={close}>✕</button>
        <button className="lightbox__btn lightbox__prev" aria-label="Previous" onClick={() => step(-1)}>←</button>
        <div>
          {current && <img ref={lbImg} src={current.src} alt={current.caption} />}
          <div className="lightbox__cap">{current?.caption}</div>
        </div>
        <button className="lightbox__btn lightbox__next" aria-label="Next" onClick={() => step(1)}>→</button>
      </div>

      <Cta />
    </div>
  );
}
