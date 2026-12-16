'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';

type BtnProps = { href: string; children: React.ReactNode; variant?: 'primary' | 'ghost'; className?: string; arrow?: boolean };

// Pill button. Hover: arrow slides 6px, darker fill wipes in (CSS, sf.css). Magnetic pull up to 8px is added below (fine pointers only).
export function SfButton({ href, children, variant = 'primary', className = '', arrow = true }: BtnProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const xt = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' });
    const yt = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' });
    const clamp = (v: number) => Math.max(-8, Math.min(8, v));
    const mv = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      xt(clamp((e.clientX - (r.left + r.width / 2)) * 0.25));
      yt(clamp((e.clientY - (r.top + r.height / 2)) * 0.3));
    };
    const lv = () => { xt(0); yt(0); };
    el.addEventListener('pointermove', mv);
    el.addEventListener('pointerleave', lv);
    return () => { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerleave', lv); };
  }, []);
  const cls = `sf-btn sf-btn--${variant} ${className}`;
  const body = (<><span>{children}</span>{arrow && <span aria-hidden className='arr'>→</span>}</>);
  return href.startsWith('/') || href.startsWith('#')
    ? <Link ref={ref} href={href} className={cls}>{body}</Link>
    : <a ref={ref} href={href} className={cls}>{body}</a>;
}

// Text link: 11px uppercase, underline scales in from the left on hover.
export function SfTextLink({ href, children, className = '', arrow = true }: { href: string; children: React.ReactNode; className?: string; arrow?: boolean }) {
  const cls = `sf-link ${className}`;
  const body = (<>{children}{arrow && <> <span aria-hidden>→</span></>}</>);
  return href.startsWith('/') || href.startsWith('#') ? <Link href={href} className={cls}>{body}</Link> : <a href={href} className={cls}>{body}</a>;
}
