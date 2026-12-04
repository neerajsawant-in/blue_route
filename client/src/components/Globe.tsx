import { useEffect, useRef } from 'react';

/** Three.js globe, loaded as its own chunk and disposed on unmount. */
export function Globe() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let dispose: (() => void) | undefined;
    let cancelled = false;
    void import('../three/globe').then(({ initGlobe }) => {
      if (!cancelled && host.current) dispose = initGlobe(host.current);
    });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);
  return <div className="hero__globe" ref={host} />;
}
