'use client';
import { useEffect, type MutableRefObject, type RefObject } from 'react';
import { gsap } from 'gsap';

// Shared marquee engine for the offer strip and ribbon. The track must contain two identical halves.
// speed: px per second at rest. dir: 1 = moves left, -1 = moves right. Scroll velocity speeds it up (up to 3x),
// scrolling up reverses it, and velocity adds a slight skewX. Transform only. Static for reduced motion.
export function useMarquee(ref: RefObject<HTMLElement>, { speed, dir = 1, paused, skew = 6 }: { speed: number; dir?: 1 | -1; paused?: MutableRefObject<boolean>; skew?: number }) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let x = 0;
    let last = window.scrollY;
    let v = 0;
    let sign = 1;
    const tick = () => {
      const half = el.scrollWidth / 2;
      const y = window.scrollY;
      v += (y - last - v) * 0.1;
      last = y;
      if (Math.abs(v) > 0.5) sign = v < 0 ? -1 : 1;
      const boost = 1 + Math.min(2, Math.abs(v) / 15);
      if (!paused?.current && half > 0) {
        x -= (speed / 60) * gsap.ticker.deltaRatio(60) * dir * sign * boost;
        if (x <= -half) x += half;
        if (x > 0) x -= half;
      }
      const sk = Math.max(-skew, Math.min(skew, v * 0.25)) * dir;
      el.style.transform = `translate3d(${x}px,0,0) skewX(${-sk}deg)`;
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      el.style.transform = '';
    };
  }, [ref, speed, dir, paused, skew]);
}
