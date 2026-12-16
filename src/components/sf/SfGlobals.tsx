'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SfVars } from './SfVars';

// Page-wide effects: the 2px scroll-progress line. (The fixed film-grain overlay was removed: nothing is drawn over the video or the cards.)
// Smooth scrolling (Lenis) and the custom cursor live in SmoothScroll / Cursor and are shared by every page.
export function SfGlobals() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!bar.current) return;
    const t = gsap.to(bar.current, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });
    return () => { t.scrollTrigger?.kill(); t.kill(); };
  }, []);
  return (
    <>
      <SfVars />
      <div ref={bar} aria-hidden className='fixed left-0 top-0 z-[120] h-[2px] w-full origin-left scale-x-0 bg-[#ff3d9a]' />
    </>
  );
}
