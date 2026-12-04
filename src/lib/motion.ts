import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import Lenis from 'lenis';
import { prefersReducedMotion } from './dom';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

export const reduceMotion = prefersReducedMotion();

/** Smooth scroll, driven by GSAP's ticker so ScrollTrigger stays in sync. */
export const lenis: Lenis | null = reduceMotion
  ? null
  : new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });

if (lenis) {
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

export const scrollTo = (target: HTMLElement | number, offset = 0): void => {
  if (lenis) lenis.scrollTo(target, { offset });
  else if (typeof target === 'number') window.scrollTo({ top: target + offset, behavior: 'smooth' });
  else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY + offset, behavior: 'smooth' });
};

export const lockScroll = (lock: boolean): void => {
  if (!lenis) return;
  if (lock) lenis.stop();
  else lenis.start();
};

/** Fired once the preloader / page-transition has finished. */
export const READY_EVENT = 'app:ready';
export const onReady = (fn: () => void): void => {
  if (document.documentElement.dataset.ready) fn();
  else document.addEventListener(READY_EVENT, fn, { once: true });
};
export const markReady = (): void => {
  document.documentElement.dataset.ready = '1';
  document.dispatchEvent(new CustomEvent(READY_EVENT));
  ScrollTrigger.refresh();
};

export { gsap, ScrollTrigger };
