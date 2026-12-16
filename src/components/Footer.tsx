'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { brand } from '@/brand.config';
import { NAV, SERVICES } from '@/lib/siteContent';
import { useMotion } from './home/motionKit';
import { SfVars } from './sf/SfVars';

const col = 'text-[14px] text-[color:var(--text-on-dark-muted)] transition-colors duration-300 hover:text-white';
const colHead = 'sf-label mb-5 !tracking-[0.18em]';

// Footer: link columns only. The second navigation row was removed; the single sticky nav serves the whole site.
// The wordmark wrapper has a natural height (line-height 1 plus bottom padding), so no letter is ever clipped, and it is sized to fit on one line.
export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const hello = brand.email ? `mailto:${brand.email}` : '/contact';
  const words = brand.name.split(' ');
  const first = words[0].toUpperCase();
  const rest = words.slice(1).join(' ').toUpperCase();

  useMotion(ref, (el, c) => {
    const on = (t: string, s = 'top 88%') => ({ trigger: t, start: s, once: true });
    gsap.from('[data-f=big]', { opacity: 0, y: 40, duration: 1, ease: 'power3.out', scrollTrigger: on('[data-f=big]') });
    gsap.from('[data-f=col]', { opacity: 0, y: 28, duration: 0.9, stagger: 0.12, ease: 'power3.out', scrollTrigger: on('[data-f=cols]') });
    // ANIMATION: wordmark letters rise in staggered when the footer enters.
    gsap.from('[data-wl]', { yPercent: 115, duration: 1.2, stagger: 0.05, ease: 'expo.out', scrollTrigger: on('[data-f=wm]', 'top 98%') });
    // ANIMATION: pink gradient shine travels across the wordmark, tied to scroll.
    gsap.fromTo('[data-wl]', { backgroundPositionX: '100%' }, { backgroundPositionX: '0%', ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom bottom', scrub: true } });
    if (c.desk) gsap.fromTo('[data-f=inner]', { y: 80 }, { y: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 30%', scrub: true } });
  });

  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const letters = (s: string, italic = false) => s.split('').map((ch, i) => (
    <span key={`${s}-${i}`} data-wl className={`sf-wl inline-block ${italic ? 'font-serif italic' : ''}`}>{ch === ' ' ? '\u00a0' : ch}</span>
  ));

  return (
    <footer ref={ref} data-theme='dark' className='sf sf-dark relative isolate overflow-hidden pt-20 md:pt-28' style={{ background: 'linear-gradient(180deg, var(--ink-900) 0%, var(--ink-800) 55%, var(--purple-700) 100%)' }}>
      <SfVars />
      <div aria-hidden className='sf-blob -bottom-72 right-0' style={{ opacity: 0.3, background: 'var(--purple-500)' }} />
      <div data-f='inner' className='sf-container'>
        <div data-f='big' className='pb-16 md:pb-24'>
          <p className='sf-label'>Let&apos;s talk</p>
          <a href={hello} className='group relative mt-6 block w-fit font-display text-[clamp(3rem,6vw,4.5rem)] font-light leading-none tracking-[-0.03em]'>
            Start a project
            <span aria-hidden className='ml-3 inline-block font-serif italic text-[color:var(--pink-500)] transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:translate-x-2'>↗</span>
            <span aria-hidden className='absolute -bottom-3 left-0 h-px w-full origin-left scale-x-0 bg-[color:var(--pink-500)] transition-transform duration-700 ease-out group-hover:scale-x-100' />
          </a>
        </div>

        <div data-f='cols' className='grid grid-cols-2 gap-x-6 gap-y-12 border-t border-white/[0.12] pt-12 md:grid-cols-4'>
          <div data-f='col'>
            <p className={colHead}>Navigate</p>
            <ul className='space-y-3'>
              <li><Link href='/' className={col}>Home</Link></li>
              {NAV.map((l) => <li key={l.href}><Link href={l.href} className={col}>{l.label}</Link></li>)}
              <li><Link href='/insights' className={col}>Insights</Link></li>
            </ul>
          </div>
          <div data-f='col'>
            <p className={colHead}>Services</p>
            <ul className='space-y-3'>
              {SERVICES.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} className={col}>{s.name}{s.live ? '' : ' (in development)'}</Link></li>)}
            </ul>
          </div>
          <div data-f='col'>
            <p className={colHead}>Contact</p>
            <ul className='space-y-3'>
              {brand.email && <li><a href={`mailto:${brand.email}`} className={col}>{brand.email}</a></li>}
              <li><Link href='/contact' className={col}>Start a project</Link></li>
            </ul>
            <p className='mt-6 max-w-[28ch] text-[14px] leading-relaxed text-[color:var(--text-on-dark-muted)]'>{brand.positioning}</p>
          </div>
          <div data-f='col'>
            <p className={colHead}>Follow</p>
            <ul className='space-y-3'>
              {brand.instagram && <li><a href={brand.instagram} target='_blank' rel='noopener noreferrer' className={col}>Instagram</a></li>}
              {brand.linkedin && <li><a href={brand.linkedin} target='_blank' rel='noopener noreferrer' className={col}>LinkedIn</a></li>}
              {!brand.instagram && !brand.linkedin && <li className='text-[14px] text-[color:var(--text-on-dark-muted)]'>Social links coming soon</li>}
            </ul>
          </div>
        </div>

        <div data-f='wm' className='mt-16 overflow-hidden pb-[0.08em] md:mt-24' style={{ fontSize: 'min(13vw, 190px)', lineHeight: 1 }}>
          <p aria-hidden className='flex flex-nowrap items-baseline gap-x-[0.18em] whitespace-nowrap font-display font-light leading-none tracking-[-0.04em]'>
            <span>{letters(first)}</span>
            <span>{letters(rest, true)}</span>
          </p>
          <span className='sr-only'>{brand.name}, creative digital studio</span>
        </div>

        <div className='relative z-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-white/[0.12] py-6 text-[13px] text-[color:var(--text-on-dark-muted)]'>
          <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
          <ul className='flex gap-6'>
            <li><Link href='/privacy' className='transition-colors hover:text-white'>Privacy</Link></li>
            <li><Link href='/terms' className='transition-colors hover:text-white'>Terms</Link></li>
          </ul>
          <button type='button' onClick={toTop} aria-label='Back to top' className='flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-lg text-white transition-[background-color,border-color,color] duration-300 hover:border-[color:var(--pink-500)] hover:bg-[color:var(--pink-500)] hover:text-[color:var(--ink-900)]'>↑</button>
        </div>
      </div>
    </footer>
  );
}
