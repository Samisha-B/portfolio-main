'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { brand } from '@/brand.config';
import { NAV, SERVICES } from '@/lib/siteContent';
import { useMotion } from './home/motionKit';
import { SfVars } from './sf/SfVars';

const link = 'inline-block text-[14px] leading-snug text-[color:var(--text-on-dark-muted)] transition-[color,transform] duration-300 ease-out hover:translate-x-1 hover:text-[color:var(--pink-500)] focus-visible:text-[color:var(--pink-500)]';
const muted = 'text-[14px] leading-relaxed text-[color:var(--text-on-dark-muted)]';
const rule = 'border-white/[0.12]';

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <p className='mb-6 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[color:var(--pink-500)]'>
      <span aria-hidden className='h-px w-6 bg-[color:var(--pink-500)] opacity-60' />
      {children}
    </p>
  );
}

// Footer in three parts: A) four link columns, B) the oversized wordmark, C) legal bar.
// The wordmark is measured and scaled so the whole word always fits the container width. Each letter has padding
// (cancelled by negative margin) so the italic serif letters are never cut off by the background-clip shine, and the
// wrapper clips with clip-path (generous on the sides) instead of overflow:hidden, which is what cut off the FROID letters.
export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const wmRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLParagraphElement>(null);
  const words = brand.name.split(' ');
  const first = words[0].toUpperCase();
  const rest = words.slice(1).join(' ').toUpperCase();

  useMotion(ref, (el, c) => {
    const on = (t: string, s = 'top 88%') => ({ trigger: t, start: s, once: true });
    gsap.from('[data-f=col]', { opacity: 0, y: 28, duration: 0.9, stagger: 0.12, ease: 'power3.out', scrollTrigger: on('[data-f=cols]') });
    // Wordmark letters rise in staggered when the footer enters.
    gsap.from('[data-wl]', { yPercent: 115, duration: 1.2, stagger: 0.05, ease: 'expo.out', scrollTrigger: on('[data-f=wm]', 'top 98%') });
    // Pink gradient shine travels across the wordmark, tied to scroll.
    gsap.fromTo('[data-wl]', { backgroundPositionX: '100%' }, { backgroundPositionX: '0%', ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom bottom', scrub: true } });
    if (c.desk) gsap.fromTo('[data-f=inner]', { y: 80 }, { y: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 30%', scrub: true } });
  });

  // Fit the wordmark to the container: measure it at 100px, then scale the font size so it fills the width with a little room.
  useEffect(() => {
    const w = wmRef.current;
    const p = rowRef.current;
    if (!w || !p) return;
    const fit = () => {
      w.style.fontSize = '100px';
      const natural = p.getBoundingClientRect().width;
      if (!natural) return;
      const size = Math.min(320, (100 * w.clientWidth * 0.97) / natural);
      w.style.fontSize = `${Math.floor(size * 10) / 10}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(w);
    return () => ro.disconnect();
  }, []);

  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const letters = (s: string, italic = false) => s.split('').map((ch, i) => (
    <span
      key={`${s}-${i}`}
      data-wl
      className={`sf-wl inline-block ${italic ? 'font-serif italic' : ''}`}
      style={{ padding: '0.05em 0.12em 0.14em', margin: '-0.05em -0.12em -0.14em' }}
    >{ch === ' ' ? '\u00a0' : ch}</span>
  ));

  return (
    <footer ref={ref} data-theme='dark' className='sf sf-dark relative isolate overflow-hidden pt-20 md:pt-28' style={{ background: 'linear-gradient(180deg, var(--ink-900) 0%, var(--ink-800) 55%, var(--purple-700) 100%)' }}>
      <SfVars />
      <div aria-hidden className='sf-blob -bottom-72 right-0' style={{ opacity: 0.3, background: 'var(--purple-500)' }} />
      <div data-f='inner' className='sf-container'>
        {/* A. Main navigation */}
        <div data-f='cols' className='grid grid-cols-1 gap-x-10 gap-y-12 min-[480px]:grid-cols-2 lg:grid-cols-4'>
          <div data-f='col'>
            <Heading>Navigate</Heading>
            <ul className='space-y-3'>
              <li><Link href='/' className={link}>Home</Link></li>
              {NAV.map((l) => <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>)}
              <li><Link href='/insights' className={link}>Insights</Link></li>
            </ul>
          </div>
          <div data-f='col'>
            <Heading>Services</Heading>
            <ul className='space-y-3'>
              {SERVICES.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} className={link}>{s.name}{s.live ? '' : ' (in development)'}</Link></li>)}
            </ul>
          </div>
          <div data-f='col'>
            <Heading>Contact</Heading>
            <Link href='/contact' className='btn btn-accent min-h-[44px]'>Start a project <span aria-hidden className='arr'>→</span></Link>
            {brand.email && <p className='mt-5'><a href={`mailto:${brand.email}`} className={link}>{brand.email}</a></p>}
            <p className={`mt-5 max-w-[28ch] ${muted}`}>{brand.positioning}</p>
          </div>
          <div data-f='col'>
            <Heading>Follow</Heading>
            <ul className='space-y-3'>
              {brand.instagram && <li><a href={brand.instagram} target='_blank' rel='noopener noreferrer' className={link}>Instagram</a></li>}
              {brand.linkedin && <li><a href={brand.linkedin} target='_blank' rel='noopener noreferrer' className={link}>LinkedIn</a></li>}
              {!brand.instagram && !brand.linkedin && <li className={muted}>Social links coming soon</li>}
            </ul>
          </div>
        </div>

        {/* B. Oversized wordmark between two dividers */}
        <div className={`mt-16 border-t ${rule} pt-12 md:mt-24 md:pt-16`}>
          <div
            ref={wmRef}
            data-f='wm'
            className='w-full'
            style={{ fontSize: 'min(15vw, 240px)', lineHeight: 1.1, paddingBottom: '0.1em', clipPath: 'inset(-0.1em -0.5em -0.08em -0.5em)' }}
          >
            <p ref={rowRef} aria-hidden className='inline-flex flex-nowrap items-baseline gap-x-[0.18em] whitespace-nowrap font-display font-light leading-none tracking-[-0.04em]'>
              <span>{letters(first)}</span>
              <span>{letters(rest, true)}</span>
            </p>
            <span className='sr-only'>{brand.name}, creative digital studio</span>
          </div>
        </div>

        {/* C. Legal bar */}
        <div className={`relative z-10 mt-12 grid items-center gap-x-8 gap-y-5 border-t ${rule} py-6 text-[13px] text-[color:var(--text-on-dark-muted)] md:mt-16 md:grid-cols-[1fr_auto_auto]`}>
          <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
          <ul className='flex flex-wrap gap-x-6 gap-y-2 md:justify-self-end'>
            <li><Link href='/privacy' className='transition-colors duration-300 hover:text-[color:var(--pink-500)]'>Privacy</Link></li>
            <li><Link href='/terms' className='transition-colors duration-300 hover:text-[color:var(--pink-500)]'>Terms</Link></li>
          </ul>
          <button type='button' onClick={toTop} aria-label='Back to top' className='flex h-11 w-11 items-center justify-center justify-self-start rounded-full border border-white/25 text-lg text-white transition-[background-color,border-color,color,transform] duration-300 hover:-translate-y-0.5 hover:border-[color:var(--pink-500)] hover:bg-[color:var(--pink-500)] hover:text-[color:var(--ink-900)] md:justify-self-end'>↑</button>
        </div>
      </div>
    </footer>
  );
}
