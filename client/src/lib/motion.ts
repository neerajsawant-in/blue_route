import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import { prefersReducedMotion } from './dom';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, useGSAP);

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

export const scrollTo = (target: HTMLElement | number, offset = 0, immediate = false): void => {
  if (lenis) {
    lenis.scrollTo(target, { offset, immediate, force: true });
    return;
  }
  const top = typeof target === 'number' ? target : target.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: top + offset, behavior: immediate ? 'instant' : 'smooth' });
};

export const lockScroll = (lock: boolean): void => {
  if (!lenis) return;
  if (lock) lenis.stop();
  else lenis.start();
};

export { gsap, ScrollTrigger, useGSAP };
