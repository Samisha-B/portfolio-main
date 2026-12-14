'use client';
import { ReactNode, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { reduced } from './Reveal';

// Plays once when the block enters the viewport (never re-hides on scroll back).
// Children marked data-reveal are staggered; with none marked, the wrapper itself animates.
// Elements marked data-accent (see AccentText) shift colour after the lift.
// Defaults follow the site's reveal language: 28px lift, 650ms, 100ms stagger.
type Props = {
  children: ReactNode;
  className?: string;
  y?: number;
  scale?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
  start?: string;
  accent?: string;
  accentFrom?: string;
};

export default function ScrollReveal({
  children,
  className = '',
  y = 28,
  scale = 1,
  duration = 0.65,
  stagger = 0.1,
  delay = 0,
  start = 'top 88%',
  accent = '#F02D91',
  accentFrom = '#FFF0E8',
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = ref.current;
    if (!el || reduced()) return; // content stays fully visible
    const items = Array.from(el.querySelectorAll('[data-reveal]'));
    const targets = items.length ? items : [el];
    const accents = el.querySelectorAll('[data-accent]');
    const trigger = () => ({ trigger: el, start, once: true });
    const ctx = gsap.context(() => {
      gsap.fromTo(targets, { opacity: 0, y, scale }, { opacity: 1, y: 0, scale: 1, duration, delay, stagger, ease: 'power3.out', clearProps: 'transform', scrollTrigger: trigger() });
      if (accents.length) {
        gsap.fromTo(accents, { color: accentFrom }, { color: accent, duration: 0.9, delay: delay + 0.35, ease: 'power2.out', scrollTrigger: trigger() });
      }
    }, el);
    return () => ctx.revert();
  }, [y, scale, duration, delay, stagger, start, accent, accentFrom]);

  return <div ref={ref} className={className}>{children}</div>;
}

// *word* markup renders as an italic serif accent that ScrollReveal can colour.
export function AccentText({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('*') ? (
          <em key={i} data-accent className='font-serif font-normal italic tracking-normal'>{p.slice(1, -1)}</em>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </>
  );
}
