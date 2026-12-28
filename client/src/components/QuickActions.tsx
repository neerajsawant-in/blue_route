import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { COMPANY } from '../data/content';
import { lenis } from '../lib/motion';
import { Icon } from './Icon';
import { TLink } from './TLink';

/**
 * Always-reachable call and quote buttons (conversion). Appear once the visitor scrolls past the
 * first screen and step aside at the very bottom: a floating pair on desktop, a full-width bar on phones.
 */
export function QuickActions() {
  const { pathname } = useLocation();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    // Hidden on the first screen and again at the very bottom, where they would cover the footer bar.
    const update = (y: number): void => setShown(y > 420 && y + window.innerHeight < document.documentElement.scrollHeight - 90);
    update(window.scrollY);
    if (lenis) return lenis.on('scroll', ({ scroll }: { scroll: number }) => update(scroll));
    const onScroll = (): void => update(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const phone = COMPANY.phones[0];
  return (
    <div className={shown ? 'qa is-shown' : 'qa'} role="complementary" aria-label="Quick contact">
      <a className="qa__btn qa__call" href={`tel:${phone.tel}`} aria-label={`Call ${phone.label}`}>
        <Icon name="phone" />
        <span>Call {phone.short}</span>
      </a>
      {!/^\/enquiry\/?$/.test(pathname) && (
        <TLink className="qa__btn qa__quote" to="/enquiry">
          <span>Get a free quote</span>
        </TLink>
      )}
    </div>
  );
}
