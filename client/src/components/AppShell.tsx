import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router';
import { gsap, reduceMotion, scrollTo } from '../lib/motion';

interface AppState {
  /** True once the preloader has finished; page animations wait for it. */
  ready: boolean;
  markReady: () => void;
  /** Navigate with the curtain wipe. */
  go: (to: string) => void;
}

const AppContext = createContext<AppState | null>(null);

export const useApp = (): AppState => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppShell>');
  return ctx;
};

/** Holds the "ready" flag and the curtain page transition. */
export function AppShell({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const curtain = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  const markReady = useCallback(() => setReady(true), []);

  const go = useCallback(
    (to: string) => {
      const bars = curtain.current ? Array.from(curtain.current.children) : [];
      document.body.classList.remove('menu-open');
      if (reduceMotion || !bars.length) {
        navigate(to);
        return;
      }
      if (busy.current) return;
      busy.current = true;
      gsap.set(bars, { transformOrigin: 'bottom' });
      gsap.to(bars, {
        scaleY: 1, duration: 0.7, ease: 'expo.inOut', stagger: 0.06,
        onComplete: () => {
          navigate(to);
          if (!to.includes('#')) scrollTo(0, 0, true);
          requestAnimationFrame(() => {
            gsap.set(bars, { transformOrigin: 'top' });
            gsap.to(bars, { scaleY: 0, duration: 0.8, ease: 'expo.inOut', stagger: 0.06, delay: 0.05, onComplete: () => void (busy.current = false) });
          });
        },
      });
    },
    [navigate],
  );

  const value = useMemo(() => ({ ready, markReady, go }), [ready, markReady, go]);

  return (
    <AppContext.Provider value={value}>
      {children}
      <div className="curtain" aria-hidden="true" ref={curtain}>
        <span /><span /><span /><span /><span />
      </div>
    </AppContext.Provider>
  );
}
