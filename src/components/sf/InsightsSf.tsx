'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { INSIGHT_TOPICS } from '@/lib/siteContent';
import { insightsPreview } from '@/lib/homeContent';
import { useMotion } from '../home/motionKit';
import { SectionHeader } from './SectionHeader';
import { SfTextLink } from './Button';

const ul = 'bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat [box-decoration-break:clone] transition-[background-size] duration-700 group-hover:bg-[length:100%_1px]';

function Thumb({ i }: { i: number }) {
  const hot = 'var(--color-hot)';
  const lav = 'var(--color-orchid)';
  return (
    <svg viewBox='0 0 72 72' className='h-full w-full' fill='none' aria-hidden>
      {i === 0 ? [18, 28, 38, 48, 58].map((y, k) => <line key={y} x1='10' x2='62' y1={y} y2={y} strokeOpacity={k === 2 ? 1 : 0.35} style={{ stroke: k === 2 ? hot : lav }} />) : (<><rect x='14' y='14' width='44' height='44' strokeOpacity='0.4' style={{ stroke: lav }} /><rect x='24' y='24' width='24' height='24' style={{ stroke: hot }} /></>)}
    </svg>
  );
}

// Useful reading, on the bright palette, sized to fit one screen: heading size md, section padding clamp(56px, 8vh, 96px), grid margin 32px,
// featured card capped at 38vh. Layout kept: a featured 7-column card with rotating arcs and "01", plus compact rows on the right.
// Items stay marked "Coming soon" until real posts exist; add date, author and Article schema then.
export function InsightsSf() {
  const ref = useRef<HTMLElement>(null);
  const topics = INSIGHT_TOPICS.slice(0, 3);
  const [first, ...rest] = topics;

  useMotion(ref, (el, c) => {
    const on = (t: string, s = 'top 85%') => ({ trigger: t, start: s, once: true });
    gsap.from('[data-in=feat]', { opacity: 0, y: 50, duration: 1, ease: 'power3.out', scrollTrigger: on('[data-in=feat]') });
    // ANIMATION: list rows slide in from the right in sequence.
    gsap.from('[data-in=row]', { opacity: 0, x: 60, duration: 0.9, stagger: 0.15, ease: 'power3.out', scrollTrigger: on('[data-in=list]') });
    gsap.from('[data-in=more]', { opacity: 0, y: 12, duration: 0.8, scrollTrigger: on('[data-in=more]', 'top 95%') });
    // ANIMATION: arcs rotate 0 -> 20deg with scroll.
    if (c.desk) gsap.fromTo('[data-in=arcs]', { rotation: 0, scale: 1 }, { rotation: 20, scale: 1.08, ease: 'none', transformOrigin: '0% 100%', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  return (
    <section ref={ref} id='insights' data-theme='light' aria-labelledby='in-h' className='sf sf-light paper relative' style={{ paddingBlock: 'clamp(56px, 8vh, 96px)' }}>
      <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(34% 40% at 100% 0%, rgb(var(--c-hot) / 0.10), transparent 70%)' }} />
      <div className='sf-container'>
        <SectionHeader id='in-h' label={insightsPreview.eyebrow} lines={[insightsPreview.heading]} descriptor={insightsPreview.lead} tone='light' size='md' />

        <div className='mt-8 grid grid-cols-12 gap-x-6 gap-y-8 md:gap-x-10'>
          {first && (
            <Link href='/insights' data-in='feat' data-cursor='view' className='group col-span-12 flex flex-col md:col-span-7'>
              <div className='relative h-[38vh] max-h-[340px] min-h-[200px] overflow-hidden rounded-2xl' style={{ background: 'linear-gradient(135deg, var(--purple-700), var(--ink-900))' }}>
                <div className='absolute inset-0 transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]'>
                  <svg data-in='arcs' viewBox='0 0 480 300' preserveAspectRatio='xMinYMax slice' className='absolute inset-0 h-full w-full' fill='none' aria-hidden>
                    {[60, 110, 160, 210, 260, 310].map((r, k) => <circle key={r} cx='40' cy='300' r={r} strokeOpacity={k === 2 ? 0.9 : 0.35} style={{ stroke: k === 2 ? 'var(--color-hot)' : 'var(--color-orchid)' }} />)}
                    {[300, 340, 380, 420, 460].map((x) => <line key={x} x1={x} y1='30' x2={x} y2='270' strokeOpacity='0.12' style={{ stroke: 'var(--text-on-dark)' }} />)}
                  </svg>
                </div>
                <span aria-hidden className='absolute bottom-2 left-6 font-serif text-[clamp(5rem,9vw,8rem)] italic leading-none text-peach'>01</span>
                <span className='sf-chip absolute right-5 top-5 text-peach'>Coming soon</span>
              </div>
              <div className='mt-4 flex items-start justify-between gap-6'>
                <div>
                  <p className='sf-label'>{first.topic}</p>
                  <p className='mt-3 max-w-[30ch] font-display text-[clamp(1.25rem,1.8vw,1.5rem)] font-light leading-[1.15] tracking-[-0.02em]'><span className={ul}>{first.title}</span></p>
                </div>
                <span aria-hidden className='flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/30 font-serif text-xl transition-[background-color,color,border-color] duration-500 group-hover:border-hot group-hover:bg-hot group-hover:text-ink'>↗</span>
              </div>
            </Link>
          )}

          <ul data-in='list' className='col-span-12 flex flex-col justify-between border-b sf-hair-l md:col-span-5'>
            {rest.map((t, i) => (
              <li key={t.title} data-in='row' className='flex-1 border-t sf-hair-l'>
                <Link href='/insights' className='group relative flex h-full items-center gap-4 py-4'>
                  <span className='relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-ink'>
                    <span className='absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.08]'><Thumb i={i} /></span>
                  </span>
                  <span className='min-w-0 flex-1'>
                    <span className='flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[color:var(--text-on-light-muted)]'>0{i + 2} · {t.topic}<span className='sf-chip !px-2 !py-0.5'>Coming soon</span></span>
                    <span className='mt-1.5 block font-display text-[clamp(1rem,1.25vw,1.125rem)] font-light leading-snug tracking-[-0.01em] transition-transform duration-500 group-hover:translate-x-2'>{t.title}</span>
                  </span>
                  <span aria-hidden className='font-serif text-2xl transition-[transform,color] duration-500 group-hover:rotate-45 group-hover:text-pinktext'>→</span>
                  <span aria-hidden className='absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-hot transition-transform duration-700 group-hover:scale-x-100' />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div data-in='more' className='mt-6'><SfTextLink href={insightsPreview.cta.href}>{insightsPreview.cta.label}</SfTextLink></div>
      </div>
    </section>
  );
}
