'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { MaskText, useMotion } from '../home/motionKit';

// Splits copy into one line per sentence so headlines always break on the same left edge.
export const sentences = (t: string) => {
  const out: string[] = [];
  let cur: string[] = [];
  t.split(' ').forEach((w) => { cur.push(w); if (w.endsWith('.')) { out.push(cur.join(' ')); cur = []; } });
  if (cur.length) out.push(cur.join(' '));
  return out;
};

type Props = {
  id?: string;
  label: string;
  lines: string[];
  descriptor?: string;
  tone?: 'dark' | 'light';
  size?: 'xl' | 'md';
  upper?: boolean;
  gradientLast?: boolean;
  className?: string;
};

// Shared header pattern: pink label with 24px line -> display headline -> optional descriptor on cols 9-12.
// ANIMATION: headline words slide up inside a mask (0.9s, 0.06s stagger) when the header enters the viewport.
export function SectionHeader({ id, label, lines, descriptor, tone = 'dark', size = 'xl', upper = false, gradientLast = false, className = '' }: Props) {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, (el) => {
    const trigger = { trigger: el, start: 'top 85%', once: true };
    gsap.from(el.querySelectorAll('[data-lbl]'), { opacity: 0, y: 10, duration: 0.7, scrollTrigger: trigger });
    gsap.from(el.querySelectorAll('[data-mw]'), { yPercent: 110, duration: 0.9, stagger: 0.06, ease: 'expo.out', scrollTrigger: trigger });
    gsap.from(el.querySelectorAll('[data-desc]'), { opacity: 0, y: 16, duration: 0.9, delay: 0.3, scrollTrigger: trigger });
  });
  const muted = tone === 'dark' ? 'sf-muted-d' : 'sf-muted-l';
  const h2 = (
    <h2 id={id} className={`sf-h2 font-display ${size === 'md' ? 'sf-h2--md' : ''} ${upper ? 'uppercase' : ''} ${gradientLast ? 'sf-grad-last' : ''} ${descriptor ? 'col-span-12 md:col-span-8' : ''}`}>
      {lines.map((l) => <span key={l} className='block'><MaskText text={l} emClass='font-serif sf-em' /></span>)}
    </h2>
  );
  return (
    <header ref={ref} className={className}>
      <p data-lbl className='sf-label'>{label}</p>
      {descriptor ? (
        <div className='mt-6 grid grid-cols-12 items-end gap-x-6 gap-y-6'>
          {h2}
          <p data-desc className={`col-span-12 max-w-sm text-[14px] leading-relaxed md:col-span-4 md:pb-3 ${muted}`}>{descriptor}</p>
        </div>
      ) : (
        <div className='mt-6'>{h2}</div>
      )}
    </header>
  );
}
