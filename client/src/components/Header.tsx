import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router';
import { COMPANY, NAV } from '../data/content';
import { gsap, lenis, lockScroll } from '../lib/motion';
import { useApp } from './AppShell';
import { Btn, TLink } from './TLink';
import logo from '../assets/img/logo.png';

export function Header() {
  const { go } = useApp();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const menu = useRef<HTMLDivElement>(null);

  // Solid background after 40px; hide when scrolling down, show when scrolling up.
  useEffect(() => {
    let last = 0;
    const update = (y: number): void => {
      setScrolled(y > 40);
      setHidden(y > last && y > 400);
      last = y;
    };
    if (lenis) return lenis.on('scroll', ({ scroll }: { scroll: number }) => update(scroll));
    const onScroll = (): void => update(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    lockScroll(open);
    if (open && menu.current) {
      gsap.fromTo(menu.current.querySelectorAll('nav a'), { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, stagger: 0.05, duration: 0.8, ease: 'expo.out', delay: 0.25 });
    }
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  const navTo = (to: string) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    setOpen(false);
    if (to !== pathname) go(to);
  };

  return (
    <>
      <div className="topbar">
        <div className="container">
          <div className="topbar__group"><span className="topbar__addr">{COMPANY.shortAddress}</span></div>
          <div className="topbar__group">
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            {COMPANY.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>)}
          </div>
        </div>
      </div>
      <header className={['header', scrolled && 'is-scrolled', hidden && !open && 'is-hidden'].filter(Boolean).join(' ')}>
        <div className="container">
          <TLink className="brand" to="/" aria-label="Blueroute Logistics home">
            <img src={logo} alt="Blueroute Logistics logo" />
            <span className="brand__name">BLUEROUTE<small>Beyond Logistics</small></span>
          </TLink>
          <nav className="nav" aria-label="Main">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end className={({ isActive }) => (isActive ? 'is-active' : undefined)} onClick={navTo(n.to)}>
                <span className="m"><span className="t" data-t={n.label}>{n.label}</span></span>
              </NavLink>
            ))}
          </nav>
          <div className="header__cta">
            <Btn solid to="/enquiry">Quick enquiry</Btn>
            <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}><span /><span /></button>
          </div>
        </div>
      </header>
      <div className="mmenu" ref={menu}>
        <nav>
          {NAV.map((n) => <NavLink key={n.to} to={n.to} end onClick={navTo(n.to)}>{n.label}</NavLink>)}
        </nav>
        <div className="mmenu__foot">
          {COMPANY.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>)}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        </div>
      </div>
    </>
  );
}
