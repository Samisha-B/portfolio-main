'use client';

import { Fragment, useLayoutEffect, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export type Cond = { base: boolean; desk: boolean; fine: boolean };

// Runs build() inside a gsap.matchMedia scope. base = motion allowed, desk = md+ (parallax / sticky), fine = md+ with a real cursor.
export function useMotion(ref: RefObject<HTMLElement>, build: (el: HTMLElement, c: Cond) => void | (() => void)) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const ok = '(prefers-reduced-motion: no-preference)';
    const mm = gsap.matchMedia();
    mm.add(
      { base: ok, desk: `(min-width: 768px) and ${ok}`, fine: `(min-width: 768px) and (hover: hover) and (pointer: fine) and ${ok}` },
      (ctx) => {
        const c = ctx.conditions as unknown as Cond;
        if (!c.base) return;
        let cleanup: void | (() => void);
        const g = gsap.context(() => { cleanup = build(el, c); }, el);
        return () => { if (cleanup) cleanup(); g.revert(); };
      }
    );
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

// Text with *accent* words. Each word sits in a clipping mask so it can rise into place (animate [data-mw] with yPercent).
export function MaskText({ text, emClass = 'font-serif text-hot' }: { text: string; emClass?: string }) {
  return (
    <>
      {text.split('*').flatMap((seg, si) =>
        seg.split(' ').filter(Boolean).map((w, wi) => (
          <Fragment key={`${si}-${wi}`}>
            <span className='inline-block overflow-hidden pb-[0.14em] pr-[0.06em] align-bottom'>
              <span data-mw className={`inline-block ${si % 2 ? emClass : ''}`} style={si % 2 ? { fontStyle: 'italic' } : undefined}>{w}</span>
            </span>{' '}
          </Fragment>
        ))
      )}
    </>
  );
}

export function addMagnets(root: HTMLElement, sel = '.ft-mag'): () => void {
  const off: Array<() => void> = [];
  root.querySelectorAll<HTMLElement>(sel).forEach((b) => {
    const xTo = gsap.quickTo(b, 'x', { duration: 0.4, ease: 'power3.out' });
    const yTo = gsap.quickTo(b, 'y', { duration: 0.4, ease: 'power3.out' });
    const mv = (e: PointerEvent) => {
      const r = b.getBoundingClientRect();
      xTo(Math.max(-8, Math.min(8, (e.clientX - (r.left + r.width / 2)) * 0.2)));
      yTo(Math.max(-5, Math.min(5, (e.clientY - (r.top + r.height / 2)) * 0.25)));
    };
    const lv = () => { xTo(0); yTo(0); };
    b.addEventListener('pointermove', mv);
    b.addEventListener('pointerleave', lv);
    off.push(() => { b.removeEventListener('pointermove', mv); b.removeEventListener('pointerleave', lv); });
  });
  return () => off.forEach((f) => f());
}
