'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { approach } from '@/lib/homeContent';

const steps = approach.steps;

// A pinned, scroll-driven walk through the five steps: one large word at a time, with a
// progress track along the bottom. On mobile (or reduced motion) the steps simply stack.
// The steps wrapper must NOT be a positioned box on desktop: the absolutely positioned panels
// have to size against the full-height section, otherwise they collapse to the top edge.
export default function Approach() {
  const sec = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = sec.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const panels = gsap.utils.toArray<HTMLElement>('[data-step]', el);
      const fills = gsap.utils.toArray<HTMLElement>('[data-fill]', el);
      const n = panels.length;
      gsap.set(panels.slice(1), { autoAlpha: 0, y: 50 });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: '+=220%',
          pin: true,
          scrub: 0.6,
          onUpdate: (s) => setActive(Math.min(n - 1, Math.round(s.progress * (n - 1)))),
        },
      });
      panels.forEach((p, i) => {
        if (i > 0) {
          tl.to(panels[i - 1], { autoAlpha: 0, y: -50, duration: 1 }, '+=0.2');
          tl.fromTo(p, { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 1 }, '<0.25');
        }
        tl.addLabel('s' + i, i === 0 ? 0 : '<');
        tl.fromTo(fills[i], { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: 'none' }, 's' + i);
      });
      tl.to({}, { duration: 0.3 });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id='approach' ref={sec} data-theme='dark' className='grad-royal relative bg-royal px-6 py-16 text-peach md:h-screen md:overflow-hidden md:px-0 md:py-0'>
      <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(45% 55% at 0% 100%, rgba(24,10,21,0.6), transparent 70%), radial-gradient(35% 45% at 100% 0%, rgba(214,255,98,0.08), transparent 70%)' }} />
      <div className='relative md:absolute md:inset-x-16 md:top-28 md:z-10'>
        <div className='flex items-baseline justify-between'>
          <p className='eyebrow'>{approach.eyebrow}</p>
          <p aria-hidden className='hidden text-xs tracking-[0.3em] text-dusty md:block'>{String(active + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}</p>
        </div>
        <h2 className='mt-3 font-serif text-2xl italic text-bloom md:text-3xl'>{approach.heading}</h2>
      </div>

      <div className='relative mt-8 md:static md:mt-0'>
        {steps.map((s) => (
          <article key={s.n} data-step className='border-t border-peach/20 py-8 md:absolute md:inset-0 md:flex md:items-center md:border-0 md:px-16 md:py-0'>
            <div className='grid w-full gap-6 md:grid-cols-12 md:items-end md:gap-8'>
              <div className='md:col-span-8'>
                <span className='font-serif text-3xl italic text-bloom md:text-4xl'>{s.n}</span>
                <h3 className='mt-2 font-display text-[16vw] font-light leading-[0.9] tracking-tightest md:text-[10vw]'>{s.t}</h3>
              </div>
              <p className='text-lg text-peach/85 md:col-span-3 md:col-start-10 md:pb-4'>{s.d}</p>
            </div>
          </article>
        ))}
      </div>

      <ol aria-hidden className='relative hidden md:absolute md:inset-x-16 md:bottom-10 md:grid md:grid-cols-5 md:gap-4'>
        {steps.map((s, i) => (
          <li key={s.n} className={`transition-opacity duration-500 ${i <= active ? 'opacity-100' : 'opacity-50'}`}>
            <div className='h-px w-full bg-peach/25'>
              <div data-fill className='h-px origin-left scale-x-0 bg-hot' />
            </div>
            <p className={`mt-3 text-[10px] uppercase tracking-[0.22em] transition-colors duration-500 ${i === active ? 'text-peach' : 'text-dusty'}`}>{s.n} {s.t}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
