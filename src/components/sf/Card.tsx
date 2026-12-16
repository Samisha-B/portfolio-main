'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

type Props = { children: React.ReactNode; className?: string; mode?: 'tilt' | 'scale'; viewCursor?: boolean };

// Interactive card. tilt: lifts 8px and rotates up to 6deg toward the cursor (perspective 1000px) with a moving radial highlight.
// scale: grows to 1.02. Both are skipped on touch devices and for reduced motion. viewCursor shows the custom cursor label 'View'.
export function SfCard({ children, className = '', mode = 'tilt', viewCursor = false }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const mv = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--mx', `${(px + 0.5) * 100}%`);
      el.style.setProperty('--my', `${(py + 0.5) * 100}%`);
      if (mode === 'tilt') gsap.to(el, { rotateY: px * 12, rotateX: -py * 12, y: -8, transformPerspective: 1000, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
    };
    const enter = () => { if (mode === 'scale') gsap.to(el, { scale: 1.02, duration: 0.5, ease: 'power3.out' }); };
    const lv = () => gsap.to(el, { rotateX: 0, rotateY: 0, y: 0, scale: 1, duration: 0.7, ease: 'power3.out', overwrite: 'auto' });
    el.addEventListener('pointermove', mv);
    el.addEventListener('pointerenter', enter);
    el.addEventListener('pointerleave', lv);
    return () => { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerenter', enter); el.removeEventListener('pointerleave', lv); };
  }, [mode]);
  return (
    <div ref={ref} data-cursor={viewCursor ? 'view' : undefined} className={`sf-card sf-tilt relative ${className}`}>
      {children}
      <span aria-hidden className='sf-hl' />
    </div>
  );
}
