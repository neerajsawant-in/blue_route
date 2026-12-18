import { useEffect, useRef } from 'react';

type NavigatorHints = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } };

/** Skip the WebGL globe on low-power devices, data-saver or slow connections, and where WebGL is missing. */
function canRunGlobe(): boolean {
  const nav = navigator as NavigatorHints;
  if (nav.connection?.saveData || /(^|-)2g$/.test(nav.connection?.effectiveType ?? '')) return false;
  if ((nav.hardwareConcurrency ?? 8) <= 2 || (nav.deviceMemory ?? 8) <= 2) return false;
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') ?? c.getContext('webgl'));
  } catch {
    return false;
  }
}

/** Three.js globe, loaded as its own chunk once the page is idle, and disposed on unmount. */
export function Globe() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let dispose: (() => void) | undefined;
    let cancelled = false;
    if (!canRunGlobe()) return;
    const load = (): void => {
      void import('../three/globe').then(({ initGlobe }) => {
        if (!cancelled && host.current) dispose = initGlobe(host.current);
      });
    };
    // Wait until the page has painted and the browser is idle, so the 3D code never delays first load.
    const hasIdle = typeof window.requestIdleCallback === 'function';
    const idle = hasIdle ? window.requestIdleCallback(load, { timeout: 2500 }) : setTimeout(load, 1200);
    return () => {
      cancelled = true;
      if (hasIdle) window.cancelIdleCallback(idle as number);
      else clearTimeout(idle);
      dispose?.();
    };
  }, []);
  return <div className="hero__globe" ref={host} />;
}
