'use client';

import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { why } from '@/lib/homeContent';
import { useMotion } from '../home/motionKit';
import { SectionHeader } from './SectionHeader';

const pad = (n: number) => String(n).padStart(2, '0');

export function Approach() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const words = why.heading.split(' ');
  const lines = [words.slice(0, -1).join(' '), words[words.length - 1]];
  const total = why.items.length;

  useMotion(ref, (el, c) => {
    const list = el.querySelector<HTMLElement>('[data-ap=list]');
    const pin = el.querySelector<HTMLElement>('[data-ap=pin]');
    if (!list) return;
    Array.from(el.querySelectorAll<HTMLElement>('[data-ap=row]')).forEach((row, i) => {
      const txt = row.querySelector<HTMLElement>('[data-ap=txt]');
      const ul = row.querySelector<HTMLElement>('[data-ap=ul]');
      if (c.desk && txt && ul) {
        // ANIMATION: scrubbed emphasis. Active row = full opacity, +16px x, pink underline drawn. Muted rows stay >= 4.5:1 (opacity .6).
        ScrollTrigger.create({
          trigger: row, start: 'top 70%', end: 'bottom 30%', scrub: true,
          onUpdate: (s) => {
            const d = Math.min(1, Math.abs(s.progress - 0.5) * 2);
            const k = 1 - d * d;
            gsap.set(txt, { opacity: 0.6 + 0.4 * k, x: 16 * k });
            gsap.set(ul, { scaleX: k > 0.55 ? (k - 0.55) / 0.45 : 0 });
          },
        });
        ScrollTrigger.create({ trigger: row, start: 'top 50%', end: 'bottom 50%', onToggle: (s) => { if (s.isActive) setActive(i); } });
      } else {
        gsap.from(row, { opacity: 0, y: 24, duration: 0.8, scrollTrigger: { trigger: row, start: 'top 90%', once: true } });
      }
    });
    if (c.desk && pin) {
      // ANIMATION: left column pinned (GSAP pin) while the five statements scroll past.
      ScrollTrigger.create({
        trigger: list, start: 'top 20%', pin, pinSpacing: false, invalidateOnRefresh: true,
        end: () => `+=${Math.max(0, list.offsetHeight - pin.offsetHeight)}`,
      });
      gsap.fromTo('[data-ap=fill]', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: list, start: 'top 50%', end: 'bottom 50%', scrub: true } });
    }
    return () => setActive(0);
  });

  return (
    <section ref={ref} id='approach' data-theme='light' aria-labelledby='ap-h' className='sf sf-section sf-light'>
      <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(45% 50% at 0% 100%, rgba(199,165,232,0.55), rgba(255,61,154,0.10) 45%, transparent 75%)' }} />
      <div aria-hidden className='pointer-events-none absolute inset-x-0 top-0 h-28' style={{ background: 'linear-gradient(#14081f, rgba(20,8,31,0))' }} />
      <div aria-hidden className='pointer-events-none absolute inset-x-0 bottom-0 h-28' style={{ background: 'linear-gradient(rgba(20,8,31,0), #14081f)' }} />
      <div className='sf-container'>
        <SectionHeader id='ap-h' label={why.eyebrow} lines={lines} tone='light' />
        <div className='mt-14 grid grid-cols-12 gap-x-6 border-t sf-hair-l pt-10 md:mt-20'>
          <div className='hidden md:col-span-4 md:block'>
            <div data-ap='pin'>
              <div aria-hidden className='flex font-serif text-[clamp(8rem,16vw,16rem)] italic leading-none text-[#ff3d9a]'>
                <span>0</span>
                <span className='block h-[1em] overflow-hidden'>
                  <span className='block transition-transform duration-[600ms] ease-[cubic-bezier(.65,0,.35,1)]' style={{ transform: `translateY(-${(100 / total) * active}%)` }}>
                    {why.items.map((_, i) => <span key={i} className='block h-[1em]'>{i + 1}</span>)}
                  </span>
                </span>
              </div>
              <span className='sr-only' aria-live='polite'>Principle {active + 1} of {total}</span>
              <div className='mt-8 flex gap-5'>
                <div className='relative w-px bg-[rgba(26,13,38,.15)]'><span data-ap='fill' className='absolute inset-0 origin-top bg-[#ff3d9a]' /></div>
                <ol className='space-y-2 text-[14px] font-medium tracking-[0.08em]'>
                  {why.items.map((_, i) => (
                    <li key={i} className={`transition-colors duration-500 ${i === active ? 'text-[#d6207f]' : 'text-[color:var(--text-on-light-muted)]'}`}>{pad(i + 1)} / {pad(total)}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          <ol data-ap='list' className='col-span-12 border-b sf-hair-l md:col-span-8'>
            {why.items.map((r, i) => (
              <li key={r} data-ap='row' aria-current={active === i ? 'step' : undefined} className='flex items-center gap-5 border-t sf-hair-l py-8 first:border-t-0 md:min-h-[40vh] md:py-10'>
                <span aria-hidden className='font-serif text-xl italic text-[#d6207f] md:hidden'>{pad(i + 1)}</span>
                <span className='relative inline-block'>
                  <span data-ap='txt' className='block font-display text-[clamp(2rem,2.8vw,2.5rem)] font-light leading-[1.15] tracking-[-0.02em]'>{r}</span>
                  <span data-ap='ul' aria-hidden className='absolute -bottom-3 left-0 h-px w-full origin-left scale-x-0 bg-[#ff3d9a]' />
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
