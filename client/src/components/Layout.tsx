import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { Header } from './Header';
import { Footer } from './Footer';
import { Preloader } from './Preloader';
import { QuickActions } from './QuickActions';
import { scrollTo } from '../lib/motion';

export function Layout() {
  const { pathname, hash } = useLocation();

  // Back/forward and direct visits start at the top (hash targets are handled per page).
  useEffect(() => {
    if (!hash) scrollTo(0, 0, true);
  }, [pathname, hash]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Preloader />
      <Header />
      <main key={pathname} id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <QuickActions />
    </>
  );
}
