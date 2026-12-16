'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { aboutPreview } from '@/lib/homeContent';
import { MaskText, useMotion } from '../home/motionKit';
import { sentences } from './SectionHeader';
import { SfTextLink } from './Button';
import { SfCard } from './Card';

// Palette swatches use the brand tokens (CSS variables), never raw hex.
const swatches = ['var(--ink-900)', 'var(--purple-700)', 'var(--color-royal)', 'var(--peach-50)', 'var(--color-hot)'];
const draw = { strokeDasharray: 1 } as const;
const label = 'text-[11px] font-medium uppercase tracking-[0.18em]';
const fit = { transformBox: 'fill-box', transformOrigin: '50% 50%' } as const;

// About, on the bright palette, sized for one screen on desktop (min-height 100svh, content centred, clear of the floating navbar).
// Left about 45%: label, heading, intro, link. Right about 55%: two equal cards, 16px apart, total height no more than 68vh.
// All text is the site sans; the only serif italic is the accent word and the "Aa" specimen (artwork).
export function AboutSf() {
  const ref = useRef<HTMLElement>(null);
  const lines = sentences(aboutPreview.heading);
  const [cr, te] = aboutPreview.people;

  useMotion(ref, (el) => {
    const on = (t: string, s = 'top 85%') => ({ trigger: t, start: s, once: true });
    gsap.from('[data-lbl]', { opacity: 0, y: 10, duration: 0.7, scrollTrigger: on('[data-ab=head]') });
    gsap.from('[data-mw]', { yPercent: 110, duration: 0.9, stagger: 0.06, ease: 'expo.out', scrollTrigger: on('[data-ab=head]') });
    gsap.from('[data-ab=copy] > *', { opacity: 0, y: 22, duration: 0.9, stagger: 0.12, ease: 'power3.out', scrollTrigger: on('[data-ab=copy]') });
    gsap.from('[data-ab=card]', { opacity: 0, y: 50, duration: 1, stagger: 0.15, ease: 'power3.out', scrollTrigger: on('[data-ab=cards]') });
    // Blueprint lines draw in once; then a pink pulse travels the lines on a loop (paused while off screen).
    gsap.from('[data-draw]', { strokeDashoffset: 1, duration: 1, stagger: 0.18, ease: 'power2.out', scrollTrigger: on('[data-ab=tech]', 'top 80%') });
    const nodes = Array.from(el.querySelectorAll<SVGElement>('[data-node]'));
    gsap.set('[data-pulse]', { opacity: 1 });
    const loop = gsap.timeline({ repeat: -1, paused: true });
    loop.fromTo('[data-pulse]', { strokeDashoffset: 0.1 }, { strokeDashoffset: -1, duration: 3, ease: 'none' }, 0);
    [0, 1.45, 2.85].forEach((t, i) => { if (nodes[i]) loop.fromTo(nodes[i], { scale: 1 }, { scale: 1.2, duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut', transformOrigin: '50% 50%' }, t); });
    ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? loop.play() : loop.pause()) });
  });

  return (
    <section ref={ref} id='about' data-theme='light' aria-labelledby='ab-h' className='sf sf-light paper relative flex items-center overflow-hidden pb-20 pt-28 md:min-h-[100svh] md:pb-12 md:pt-[clamp(104px,15svh,150px)]'>
      <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(40% 45% at 0% 100%, rgb(var(--c-orchid) / .4), rgb(var(--c-hot) / .08) 50%, transparent 75%)' }} />
      <div className='sf-container relative w-full'>
        <div className='grid items-center gap-10 md:grid-cols-[45fr_55fr] md:gap-x-16'>
          {/* Left */}
          <div>
            <header data-ab='head'>
              <p data-lbl className='sf-label'>{aboutPreview.eyebrow}</p>
              <h2 id='ab-h' className='mt-5 font-display font-light leading-[1] tracking-[-0.03em]' style={{ fontSize: 'clamp(2.5rem, 4.6vw, 4.5rem)' }}>
                {lines.map((l) => <span key={l} className='block'><MaskText text={l} emClass='font-serif sf-em' /></span>)}
              </h2>
            </header>
            <div data-ab='copy' className='mt-6 md:mt-8'>
              <p className='max-w-[44ch] text-[clamp(1rem,1.3vw,1.125rem)] font-light leading-[1.55]'>{aboutPreview.paragraphs[0]}</p>
              <div className='mt-6'><SfTextLink href={aboutPreview.cta.href}>{aboutPreview.cta.label}</SfTextLink></div>
            </div>
          </div>

          {/* Right: two equal cards, 16px apart, no taller than 68vh in total */}
          <div data-ab='cards' className='flex flex-col gap-4 md:h-[min(68vh,560px)]'>
            <div data-ab='card' className='min-h-[190px] flex-1 md:min-h-0'>
              <SfCard mode='scale' className='h-full overflow-hidden rounded-3xl border border-royal/20'>
                <div className='grid h-full grid-cols-[minmax(0,1fr)_auto] items-center gap-6 p-8 text-peach' style={{ background: 'linear-gradient(135deg, var(--color-royal) 0%, var(--color-hot) 100%)' }}>
                  <div>
                    <p className={label}>{cr.role}</p>
                    <p className='mt-3 text-[18px] font-light leading-snug'>{cr.note}</p>
                  </div>
                  <svg aria-hidden focusable='false' viewBox='0 0 220 170' fill='none' className='block w-auto' style={{ height: 'clamp(84px, 19vh, 176px)' }}>
                    <g transform='rotate(-4 110 65)'>
                      <rect x='55' y='0' width='110' height='130' style={{ fill: 'var(--peach-50)' }} />
                      <text x='72' y='84' style={{ fill: 'var(--ink-900)', fontFamily: 'var(--font-serif), serif', fontStyle: 'italic', fontSize: 68 }}>Aa</text>
                      <rect x='72' y='102' width='60' height='3' style={{ fill: 'var(--ink-900)', opacity: 0.35 }} />
                      <rect x='72' y='111' width='40' height='3' style={{ fill: 'var(--ink-900)', opacity: 0.2 }} />
                    </g>
                    {swatches.map((s, i) => <rect key={s} x={10 + i * 42} y='140' width='38' height='26' stroke='white' strokeOpacity='0.4' style={{ fill: s }} />)}
                  </svg>
                </div>
              </SfCard>
            </div>

            <div data-ab='card' className='min-h-[190px] flex-1 md:min-h-0'>
              <SfCard mode='scale' className='h-full overflow-hidden rounded-3xl border border-royal/20 bg-deep'>
                <div data-ab='tech' className='sf-blueprint grid h-full grid-cols-[minmax(0,1fr)_auto] items-center gap-6 p-8 text-peach'>
                  <div>
                    <p className={label}>{te.role}</p>
                    <p className='mt-3 text-[18px] font-light leading-snug'>{te.note}</p>
                  </div>
                  <svg aria-hidden focusable='false' viewBox='0 0 200 150' fill='none' className='block w-auto' style={{ height: 'clamp(84px, 19vh, 176px)' }}>
                    <path data-draw pathLength={1} style={{ ...draw, stroke: 'white', strokeOpacity: 0.55 }} strokeWidth='1.5' d='M30 40 L100 115 L170 40' />
                    <path data-pulse pathLength={1} opacity='0' strokeWidth='3.5' strokeLinecap='round' d='M30 40 L100 115 L170 40' style={{ stroke: 'var(--color-hot)', strokeDasharray: '0.1 3' }} />
                    {[[30, 40], [100, 115], [170, 40]].map(([cx, cy], i) => (
                      <circle key={i} data-node cx={cx} cy={cy} r='12' strokeWidth='1.5' style={{ ...fit, fill: 'var(--ink-800)', stroke: i === 1 ? 'var(--color-hot)' : 'white' }} />
                    ))}
                  </svg>
                </div>
              </SfCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
