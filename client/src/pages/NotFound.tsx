import { useRef } from 'react';
import { Seo } from '../components/Seo';
import { Btn } from '../components/TLink';
import { PageHero } from '../components/Sections';
import { usePageMotion } from '../hooks/usePageMotion';
import { routeHero } from '../animations/scenes';

export default function NotFound() {
  const ref = useRef<HTMLDivElement>(null);
  usePageMotion(ref, routeHero);
  return (
    <div ref={ref}>
      <Seo title="Page not found — Blueroute Logistics" description="This route doesn’t exist." />
      <PageHero
        crumb="404"
        title={<>Off the <span className="accent">route</span></>}
        text="The page you’re looking for has moved or never existed. Let’s get your shipment back on track."
        action={<Btn solid to="/">Back to home</Btn>}
      />
    </div>
  );
}
