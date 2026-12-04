import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react';
import { Link, useLocation } from 'react-router';
import { useApp } from './AppShell';
import { Arrow } from './Icon';
import { $ } from '../lib/dom';
import { scrollTo } from '../lib/motion';

type AnchorProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>;

/** Internal link that plays the curtain transition (falls back to a plain <Link>). */
export function TLink({ to, children, onClick, ...rest }: AnchorProps & { to: string; children: ReactNode }) {
  const { go } = useApp();
  const { pathname } = useLocation();
  const handle = (e: MouseEvent<HTMLAnchorElement>): void => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    const [path = '/', hash] = to.split('#');
    if (path === pathname && hash) {
      const el = $(`#${hash}`);
      if (el) scrollTo(el, -90);
      return;
    }
    if (path !== pathname || !hash) go(to);
  };
  return (
    <Link to={to} onClick={handle} {...rest}>
      {children}
    </Link>
  );
}

interface BtnProps {
  children: ReactNode;
  solid?: boolean;
  /** Internal route, e.g. "/contact" or "/services#transport". */
  to?: string;
  /** External, tel:, mailto: or same-page "#id" link. */
  href?: string;
  className?: string;
}

/** Pill button with arrow. */
export function Btn({ children, solid, to, href, className }: BtnProps) {
  const cls = ['btn', solid && 'btn--solid', className].filter(Boolean).join(' ');
  const body = <>{children}<Arrow /></>;
  if (to) return <TLink className={cls} to={to}>{body}</TLink>;
  if (href?.startsWith('#')) {
    const onClick = (e: MouseEvent<HTMLAnchorElement>): void => {
      const el = $(href);
      if (!el) return;
      e.preventDefault();
      scrollTo(el, -90);
    };
    return <a className={cls} href={href} onClick={onClick}>{body}</a>;
  }
  const external = href?.startsWith('http');
  return (
    <a className={cls} href={href} {...(external ? { target: '_blank', rel: 'noopener' } : {})}>
      {body}
    </a>
  );
}
