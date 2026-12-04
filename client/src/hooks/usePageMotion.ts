import type { RefObject } from 'react';
import { useLocation } from 'react-router';
import { useApp } from '../components/AppShell';
import { initMagnetic, initReveals } from '../animations/reveals';
import { ScrollTrigger, scrollTo, useGSAP } from '../lib/motion';
import { $ } from '../lib/dom';

type Setup = (root: HTMLElement) => void | (() => void);

/**
 * Runs a page's scroll animations once the preloader has finished.
 * Everything is created inside useGSAP's gsap.context, so tweens, pins and
 * ScrollTriggers are reverted when the route unmounts.
 */
export function usePageMotion(scope: RefObject<HTMLElement | null>, ...scenes: Setup[]): void {
  const { ready } = useApp();
  const { hash } = useLocation();

  useGSAP(
    () => {
      const root = scope.current;
      if (!ready || !root) return;
      const cleanups = scenes.map((scene) => scene(root));
      initReveals(root);
      cleanups.push(initMagnetic(root));

      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      if (hash) {
        const target = $(hash);
        if (target) requestAnimationFrame(() => scrollTo(target, -90, true));
      }
      return () => cleanups.forEach((fn) => fn?.());
    },
    { scope, dependencies: [ready], revertOnUpdate: true },
  );
}
