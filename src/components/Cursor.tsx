'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './sf/sf.css';

// Custom cursor: 10px pink dot + 36px ring that lags (lerp 0.15). Ring grows to 64px over links/buttons,
// and shows a label over [data-cursor] areas: "View" for cards, "Drag" for the process rail. Disabled on touch and for reduced motion.
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const d = dot.current, r = ring.current, l = label.current;
    if (!d || !r || !l) return;
    document.documentElement.classList.add('sf-cursor');
    gsap.set([d, r], { xPercent: -50, yPercent: -50 });
    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const rp = { ...pos };
    const move = (e: PointerEvent) => {
      pos.x = e.clientX; pos.y = e.clientY;
      gsap.set(d, { x: pos.x, y: pos.y });
      d.style.opacity = '1'; r.style.opacity = '1';
    };
    const tick = () => {
      rp.x += (pos.x - rp.x) * 0.15; rp.y += (pos.y - rp.y) * 0.15;
      gsap.set(r, { x: rp.x, y: rp.y });
      gsap.set(l, { x: rp.x, y: rp.y });
    };
    const over = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      const tag = t.closest('[data-cursor]') as HTMLElement | null;
      const hit = !!t.closest('a,button,[role=button]');
      const showLabel = !!tag && !hit;
      if (tag) l.textContent = tag.dataset.cursor === 'view' ? 'View' : (tag.dataset.cursor || '').replace(/^./, (c) => c.toUpperCase());
      const size = showLabel ? 76 : hit ? 64 : 36;
      gsap.to(r, { width: size, height: size, duration: 0.35, ease: 'power3.out' });
      gsap.to(l, { opacity: showLabel ? 1 : 0, duration: 0.25 });
      r.classList.toggle('sf-ring-fill', showLabel);
    };
    const leave = () => { d.style.opacity = '0'; r.style.opacity = '0'; };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerover', over);
    document.addEventListener('pointerleave', leave);
    gsap.ticker.add(tick);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
      document.removeEventListener('pointerleave', leave);
      gsap.ticker.remove(tick);
      document.documentElement.classList.remove('sf-cursor');
    };
  }, []);

  return (
    <>
      <div ref={ring} aria-hidden className='sf-ring' />
      <div ref={dot} aria-hidden className='sf-dot' />
      <div ref={label} aria-hidden className='sf-ring-label'>View</div>
    </>
  );
}
