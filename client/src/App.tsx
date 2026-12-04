import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { AppShell } from './components/AppShell';
import { Layout } from './components/Layout';
import Home from './pages/Home';

// Home is in the main bundle; other routes load on demand.
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Contact = lazy(() => import('./pages/Contact'));
const Enquiry = lazy(() => import('./pages/Enquiry'));
const NotFound = lazy(() => import('./pages/NotFound'));

const page = (el: React.ReactNode) => <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>{el}</Suspense>;

const router = createBrowserRouter([
  {
    element: <AppShell><Layout /></AppShell>,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: page(<About />) },
      { path: '/services', element: page(<Services />) },
      { path: '/gallery', element: page(<Gallery />) },
      { path: '/contact', element: page(<Contact />) },
      { path: '/enquiry', element: page(<Enquiry />) },
      { path: '*', element: page(<NotFound />) },
    ],
  },
], {
  // "/" normally; "/blue_route" on GitHub Pages (Vite's base path without the trailing slash).
  basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/',
});

export default function App() {
  return <RouterProvider router={router} />;
}
