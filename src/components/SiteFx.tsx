'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const TILE = 48;
const lines = (c: string) => `linear-gradient(${c} 1px, transparent 1px), linear-gradient(90deg, ${c} 1px, transparent 1px)`;
const baseLine = lines('rgb(var(--c-orchid) / 0.1)');
const spotLine = lines('rgb(var(--c-orchid) / 0.45)');

// Sitewide systems:
//  - Grid layer: 12 column lines + a 48px graph grid on one fixed layer. The graph grid scrolls at 0.3x page speed
//    (transform only, wrapped to the tile size so it loops seamlessly), and a 420px cursor spotlight (lerp 0.12) brightens it.
//  - The grid dims to 40% (about 4%) while any [data-grid-dim] section (the tunnel) is on screen.
//  - Magnetic pull (up to 8px) for every .btn outside the nav (the nav pill has its own).
// Spotlight and parallax are off for touch, small screens and reduced motion.
export default function SiteFx() {
  const root = useRef<HTMLDivElement>(null);
  const base = useRef<HTMLDivElement>(null);
  const spot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dims = Array.from(document.querySelectorAll('[data-grid-dim]'));
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      if (root.current) root.current.style.opacity = seen.size ? '0.4' : '1';
    }, { threshold: 0.3 });
    dims.forEach((d) => io.observe(d));

    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (rm) return () => io.disconnect();
    const b = base.current;
    const s = spot.current;
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const cur = { ...target };
    let shown = false;
    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!shown && s) { shown = true; s.style.opacity = '1'; }
    };
    const tick = () => {
      const desk = window.innerWidth >= 768;
      const y = desk ? -((window.scrollY * 0.3) % TILE) : 0;
      if (b) b.style.transform = `translate3d(0,${y}px,0)`;
      if (s && fine && desk) {
        cur.x += (target.x - cur.x) * 0.12;
        cur.y += (target.y - cur.y) * 0.12;
        const ex = cur.x - 210;
        const ey = cur.y - 210;
        s.style.transform = `translate3d(${ex}px,${ey}px,0)`;
        s.style.backgroundPosition = `${-ex}px ${y - 48 - ey}px`;
      }
    };
    gsap.ticker.add(tick);
    if (fine) window.addEventListener('pointermove', onMove);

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
    if (fine) window.addEventListener('pointermove', mag);

    return () => {
      io.disconnect();
      gsap.ticker.remove(tick);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointermove', mag);
    };
  }, []);

  return (
    <div ref={root} aria-hidden className='pointer-events-none fixed inset-0 z-[30] overflow-hidden transition-opacity duration-700'>
      <div ref={base} className='absolute inset-x-0 -bottom-12 -top-12' style={{ backgroundImage: baseLine, backgroundSize: `${TILE}px ${TILE}px` }} />
      <div className='absolute inset-0 hidden md:block'>
        <div className='mx-auto grid h-full max-w-[1360px] grid-cols-12 px-[clamp(20px,5vw,80px)]'>
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} className={`h-full border-l border-[rgb(var(--c-orchid)/0.1)] ${i === 11 ? 'border-r' : ''}`} />
          ))}
        </div>
      </div>
      <div ref={spot} className='absolute left-0 top-0 hidden h-[420px] w-[420px] opacity-0 transition-opacity duration-500 md:block' style={{ backgroundImage: spotLine, backgroundSize: `${TILE}px ${TILE}px`, WebkitMaskImage: 'radial-gradient(closest-side, #000, transparent)', maskImage: 'radial-gradient(closest-side, #000, transparent)' }} />
    </div>
  );
}
