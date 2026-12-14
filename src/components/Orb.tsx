'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Parallax, reduced } from './Reveal';

// 'pink' and 'lime' are older aliases of 'violet' (all render the violet-resin material).
type Tone = 'violet' | 'lime' | 'pink' | 'plum' | 'glass' | 'chrome';

// A glossy 3D bead used sparingly as decoration. Desktop only and never intercepts clicks.
// Scroll parallax via `amount`, cursor parallax scaled by `depth`, slow CSS float of `float` seconds.
export default function Orb({ className = '', size = '10vw', amount = 12, tone = 'violet', depth = 1, float = 9 }: { className?: string; size?: string; amount?: number; tone?: Tone; depth?: number; float?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced() || !window.matchMedia('(pointer: fine)').matches) return;
    const qx = gsap.quickTo(el, 'x', { duration: 1.4, ease: 'power3.out' });
    const qy = gsap.quickTo(el, 'y', { duration: 1.4, ease: 'power3.out' });
    const move = (e: MouseEvent) => {
      qx((e.clientX / window.innerWidth - 0.5) * -26 * depth);
      qy((e.clientY / window.innerHeight - 0.5) * -26 * depth);
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [depth]);

  return (
    <Parallax amount={amount} className={`pointer-events-none absolute hidden md:block ${className}`}>
      <div ref={ref}>
        <div aria-hidden className={`orb orb-${tone}`} style={{ width: size, height: size, animationDuration: `${float}s` }} />
      </div>
    </Parallax>
  );
}
