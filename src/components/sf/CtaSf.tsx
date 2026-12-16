'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { brand } from '@/brand.config';
import { finalCta } from '@/lib/homeContent';
import { processClosing } from '@/lib/processContent';
import { useMotion } from '../home/motionKit';
import { SectionHeader } from './SectionHeader';
import { SfButton } from './Button';

const plateAngles = [-4, -8, -12, -16, -20];
const marquee = "Let's build something good • ".repeat(8);

// Closing CTA on the primary violet gradient. Headline in columns 1-7; paragraph and buttons share its left edge.
// Art: layered plates fan open like pages (a new chapter) behind a pink pyramid that follows the cursor.
export function CtaSf() {
  const ref = useRef<HTMLElement>(null);
  const hello = brand.email ? `mailto:${brand.email}` : '/contact';
  const w = finalCta.heading.split(' ');
  const lines = [w.slice(0, 3).join(' '), w.slice(3).join(' ')];

  useMotion(ref, (el, c) => {
    const on = (t: string, s = 'top 80%') => ({ trigger: t, start: s, once: true });
    gsap.from('[data-cs=copy] > *', { opacity: 0, y: 24, duration: 0.9, stagger: 0.12, ease: 'power3.out', scrollTrigger: on('[data-cs=copy]', 'top 90%') });
    // ANIMATION: plates fan open (rotation 0 -> -4..-20deg, staggered), then float forever.
    el.querySelectorAll<HTMLElement>('[data-plate]').forEach((p, i) => {
      gsap.fromTo(p, { rotation: 0, opacity: 0 }, { rotation: plateAngles[i], opacity: 1, duration: 1.4, delay: i * 0.1, ease: 'power3.out', transformOrigin: '10% 90%', scrollTrigger: on('[data-cs=art]', 'top 85%') });
      gsap.to(p, { y: i % 2 ? 10 : -10, duration: 4 + i * 0.6, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    });
    // ANIMATION: shimmer sweep across the pyramid every 6s.
    gsap.fromTo('[data-shine]', { x: -260 }, { x: 260, duration: 1.6, ease: 'power2.inOut', repeat: -1, repeatDelay: 4.4 });
    // ANIMATION: marquee at 6% opacity; scroll direction flips it.
    let offScroll = () => {};
    const track = el.querySelector<HTMLElement>('[data-cs=marquee]');
    if (track) {
      const loop = gsap.to(track, { xPercent: -50, duration: 50, ease: 'none', repeat: -1 });
      let dir = 1;
      let last = window.scrollY;
      const onScroll = () => {
        const y = window.scrollY;
        const d = y > last ? 1 : -1;
        last = y;
        if (d !== dir) { dir = d; gsap.to(loop, { timeScale: dir, duration: 0.5 }); }
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      offScroll = () => window.removeEventListener('scroll', onScroll);
    }
    let offCursor = () => {};
    if (c.fine) {
      const pyr = el.querySelector<HTMLElement>('[data-cs=pyr]');
      const mv = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        if (pyr) gsap.to(pyr, { x: px * 40, y: py * 40, rotateY: px * 16, rotateX: -py * 16, transformPerspective: 900, duration: 1, ease: 'power3.out', overwrite: 'auto' });
      };
      el.addEventListener('pointermove', mv);
      offCursor = () => el.removeEventListener('pointermove', mv);
    }
    return () => { offCursor(); offScroll(); };
  });

  const stop = (v: string): React.CSSProperties => ({ stopColor: v });

  return (
    <section ref={ref} id='contact' data-theme='dark' aria-labelledby='cs-h' className='sf sf-section sf-dark' style={{ background: 'linear-gradient(160deg, var(--ink-800), var(--color-royal))' }}>
      <div aria-hidden className='sf-blob -right-40 top-0 bg-hot' style={{ opacity: 0.2 }} />
      <div aria-hidden className='pointer-events-none absolute inset-x-0 top-0 h-28' style={{ background: 'linear-gradient(var(--peach-50), transparent)' }} />
      <div aria-hidden className='pointer-events-none absolute inset-x-0 top-[42%] overflow-hidden opacity-[0.06]'>
        <div data-cs='marquee' className='flex w-max whitespace-nowrap font-display text-[10vw] font-light uppercase leading-none'><span>{marquee}</span><span>{marquee}</span></div>
      </div>

      <div data-cs='art' aria-hidden className='pointer-events-none relative mx-auto mb-12 aspect-square w-[min(80vw,420px)] md:absolute md:right-[3vw] md:top-1/2 md:mb-0 md:w-[min(42vw,620px)] md:-translate-y-1/2' style={{ perspective: 1200 }}>
        {plateAngles.map((_, i) => (
          <div key={i} data-plate className='absolute inset-[16%] rounded-2xl border border-white/20 bg-ink/45 backdrop-blur-sm' style={{ transformOrigin: '10% 90%' }} />
        ))}
        <div data-cs='pyr' className='absolute inset-[26%]'>
          <svg viewBox='0 0 200 200' className='h-full w-full overflow-visible' fill='none'>
            <defs>
              <linearGradient id='pyL' x1='0' y1='0' x2='1' y2='1'><stop offset='0' style={stop('var(--color-hot)')} /><stop offset='1' style={stop('var(--color-glow)')} /></linearGradient>
              <linearGradient id='pyR' x1='0' y1='0' x2='1' y2='1'><stop offset='0' style={stop('var(--pink-600)')} /><stop offset='1' style={stop('var(--purple-700)')} /></linearGradient>
              <linearGradient id='pyS' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stopColor='white' stopOpacity='0' /><stop offset='.5' stopColor='white' stopOpacity='.5' /><stop offset='1' stopColor='white' stopOpacity='0' /></linearGradient>
              <clipPath id='pyC'><polygon points='100,10 20,170 100,190' /><polygon points='100,10 100,190 180,170' /></clipPath>
            </defs>
            <polygon points='100,10 20,170 100,190' fill='url(#pyL)' />
            <polygon points='100,10 100,190 180,170' fill='url(#pyR)' />
            <g clipPath='url(#pyC)'><rect data-shine x='60' y='0' width='60' height='200' fill='url(#pyS)' transform='skewX(-20)' /></g>
            <g stroke='white' strokeOpacity='.6' strokeWidth='1'><polyline points='100,10 20,170 100,190 180,170 100,10' /><line x1='100' y1='10' x2='100' y2='190' /></g>
          </svg>
        </div>
      </div>

      <div className='sf-container'>
        <div className='grid grid-cols-12'>
          <div className='col-span-12 md:col-span-7'>
            <SectionHeader id='cs-h' label='Next step' lines={lines} />
            <div data-cs='copy' className='mt-10'>
              <p className='sf-body max-w-[40ch] text-[color:var(--text-on-dark-muted)]'>{finalCta.text}</p>
              <div className='mt-10 flex flex-wrap items-center gap-4'>
                <SfButton href={finalCta.cta.href} className='sf-btn-pulse'>{finalCta.cta.label}</SfButton>
                <SfButton href={hello} variant='ghost' arrow={false}>Say hello</SfButton>
              </div>
              <p className='mt-8 text-[14px] text-[color:var(--text-on-dark-muted)]'>Prefer chat? {processClosing.text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
