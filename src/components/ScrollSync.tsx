'use client';
import { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// The hero creates its pinned trigger AFTER the sections below it (it switches from a static to a
// cinematic layout on mount). GSAP refreshes triggers in creation order, so the later sections
// were measured without the hero's pin spacing and their pins started at the wrong scroll
// positions, leaving blank stretches. Sorting the triggers into page order before each refresh
// fixes that. Refreshes run when fonts load, the window loads, or the page height changes.
export default function ScrollSync() {
  useEffect(() => {
    let t = 0;
    const refresh = () => {
      window.clearTimeout(t);
      t = window.setTimeout(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      }, 200);
    };
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    const main = document.getElementById('main');
    const ro = main && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(refresh) : null;
    if (main && ro) ro.observe(main);
    const t1 = window.setTimeout(refresh, 600);
    const t2 = window.setTimeout(refresh, 1800);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener('load', refresh);
      ro?.disconnect();
    };
  }, []);
  return null;
}
