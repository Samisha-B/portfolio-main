'use client';
import { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Recalculates every scroll position when fonts load, the window finishes loading, or the page
// height changes. Without this, reveals and pins are computed against a stale layout and can
// fire too early, too late, or not at all (which shows up as blank stretches of page).
export default function ScrollSync() {
  useEffect(() => {
    let t = 0;
    const refresh = () => {
      window.clearTimeout(t);
      t = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    };
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    const main = document.getElementById('main');
    const ro = main && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(refresh) : null;
    if (main && ro) ro.observe(main);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('load', refresh);
      ro?.disconnect();
    };
  }, []);
  return null;
}
