'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';

// Sitewide effects. The fixed grid layer (48px grid, 12 column lines, cursor spotlight) was removed: the site now has one 64px grid
// that sits behind content in plain bright sections (see src/app/grid.css).
// What remains: magnetic pull (up to 8px) for every .btn outside the nav (the nav pill has its own). Fine pointers only.
export default function SiteFx() {
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || rm) return;
    let hot: HTMLElement | null = null;
    const clamp = (v: number) => Math.max(-8, Math.min(8, v));
    const mag = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest?.('.btn') as HTMLElement | null;
      const ok = el && !el.closest('header');
      if (hot && hot !== el) {
        gsap.to(hot, { x: 0, y: 0, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
        hot = null;
      }
      if (ok && el) {
        hot = el;
        const r = el.getBoundingClientRect();
        gsap.to(el, { x: clamp((e.clientX - (r.left + r.width / 2)) * 0.25), y: clamp((e.clientY - (r.top + r.height / 2)) * 0.3), duration: 0.4, ease: 'power3.out', overwrite: 'auto' });
      }
    };
    window.addEventListener('pointermove', mag);
    return () => window.removeEventListener('pointermove', mag);
  }, []);
  return null;
}
