'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Mark: white L with a bone chevron block on a flat crimson tile (same drawing as public/brand/legion-mark.svg). */
export function LogoMark({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="tt-logo__mark">
      <rect width="64" height="64" rx="8" fill="#c8283a" />
      <path d="M18 14h10v28h18v9H18z" fill="#ffffff" />
      <path d="M34 14h14v8H34z" fill="#e9dfcc" />
    </svg>
  );
}

/** Legion IPTV logo, linking home (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="Legion IPTV, home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">LEGION</span>
        <span className="mi-logo__sub">IPTV</span>
      </span>
    </Link>
  );
}
