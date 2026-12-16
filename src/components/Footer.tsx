'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { brand } from '@/brand.config';
import { NAV, SERVICES } from '@/lib/siteContent';
import { MaskText, useMotion } from './home/motionKit';

const linkCls = 'inline-block transition-[color,transform] duration-500 hover:translate-x-1 hover:text-hot';
const head = 'eyebrow mb-5';
const on = (t: string, s = 'top 88%') => ({ trigger: t, start: s, once: true });

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const hello = brand.email ? `mailto:${brand.email}` : '/contact';
  const words = brand.name.split(' ');
  const mark = `${words[0]} *${words.slice(1).join(' ')}*`;

  useMotion(ref, (el, c) => {
    gsap.from('[data-f=talk]', { opacity: 0, y: 12, duration: 0.7, scrollTrigger: on('[data-f=big]') });
    gsap.from('[data-f=big] [data-mw]', { yPercent: 118, duration: 1.2, stagger: 0.1, ease: 'expo.out', scrollTrigger: on('[data-f=big]') });
    gsap.from('[data-f=arrow]', { opacity: 0, scale: 0.6, duration: 0.9, delay: 0.4, ease: 'back.out(1.6)', scrollTrigger: on('[data-f=big]') });
    gsap.from('[data-f=line]', { scaleX: 0, transformOrigin: 'left center', duration: 1.4, ease: 'power2.inOut', scrollTrigger: on('[data-f=big]') });
    gsap.from('[data-f=col]', { opacity: 0, y: 28, duration: 0.9, stagger: 0.12, ease: 'power3.out', scrollTrigger: on('[data-f=cols]') });
    gsap.from('[data-f=mark] [data-mw]', { yPercent: 112, duration: 1.3, stagger: 0.12, ease: 'expo.out', scrollTrigger: on('[data-f=mark]', 'top 98%') });
    gsap.from('[data-f=base]', { opacity: 0, duration: 1, scrollTrigger: on('[data-f=base]', 'top 100%') });
    if (c.desk) gsap.fromTo('[data-f=bigwrap]', { y: 30 }, { y: -10, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 20%', scrub: true } });

    if (c.fine) {
      const glow = el.querySelector<HTMLElement>('[data-f=glow]');
      const bw = el.querySelector<HTMLElement>('[data-f=bigwrap]');
      const gx = glow ? gsap.quickTo(glow, 'x', { duration: 0.8, ease: 'power3.out' }) : null;
      const gy = glow ? gsap.quickTo(glow, 'y', { duration: 0.8, ease: 'power3.out' }) : null;
      const bx = bw ? gsap.quickTo(bw, 'x', { duration: 0.8, ease: 'power3.out' }) : null;
      const mv = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        if (gx && gy && glow) { gx(e.clientX - r.left - glow.offsetWidth / 2); gy(e.clientY - r.top - glow.offsetHeight / 2); }
        if (bx) bx(((e.clientX - r.left) / r.width - 0.5) * 28);
      };
      el.addEventListener('pointermove', mv);
      return () => el.removeEventListener('pointermove', mv);
    }
  });

  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer ref={ref} data-theme='dark' className='grain relative isolate overflow-hidden px-6 pt-24 text-blush md:px-16 md:pt-36' style={{ background: 'linear-gradient(180deg, #170B1D 0%, #2a0f40 55%, #4a1f78 100%)' }}>
      <div data-f='glow' aria-hidden className='pointer-events-none absolute left-0 top-0 -z-10 hidden h-[40vw] w-[40vw] md:block' style={{ background: 'radial-gradient(closest-side, rgba(240,45,145,0.12), transparent)' }} />
      <div aria-hidden className='pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orchid/60 to-transparent' />

      <div>
        <p data-f='talk' className='eyebrow'>Let&apos;s talk</p>
        <div data-f='bigwrap' className='mt-6'>
          <a href={hello} data-f='big' className='group relative block w-fit font-display text-[13vw] font-light leading-[1] tracking-tightest transition-colors duration-500 hover:text-bloom md:text-[8.6vw]'>
            <MaskText text='Start a project' />
            <span data-f='arrow' aria-hidden className='ml-[0.1em] inline-block font-serif text-hot transition-transform duration-500 ease-out group-hover:-translate-y-[0.1em] group-hover:translate-x-[0.12em]' style={{ fontStyle: 'italic' }}>↗</span>
            <span aria-hidden className='absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-hot transition-transform duration-700 ease-out group-hover:scale-x-100' />
          </a>
        </div>
        <div data-f='line' aria-hidden className='mt-4 h-px w-full bg-blush/20' />
      </div>

      <div data-f='cols' className='mt-14 grid gap-12 text-sm md:mt-20 md:grid-cols-4'>
        <div data-f='col'>
          <p className={head}>Navigate</p>
          <ul className='space-y-2.5'>
            <li><Link href='/' className={linkCls}>Home</Link></li>
            {NAV.map((l) => <li key={l.href}><Link href={l.href} className={linkCls}>{l.label}</Link></li>)}
            <li><Link href='/insights' className={linkCls}>Insights</Link></li>
          </ul>
        </div>
        <div data-f='col'>
          <p className={head}>Services</p>
          <ul className='space-y-2.5'>
            {SERVICES.map((s) => (
              <li key={s.slug}><Link href={s.live ? `/services/${s.slug}` : '/services#ai-automation'} className={linkCls}>{s.name}{s.live ? '' : ' (in development)'}</Link></li>
            ))}
          </ul>
        </div>
        <div data-f='col'>
          <p className={head}>Contact</p>
          <ul className='space-y-2.5'>
            {brand.email && <li><a href={`mailto:${brand.email}`} className={linkCls}>{brand.email}</a></li>}
            <li><Link href='/contact' className={linkCls}>Start a project</Link></li>
          </ul>
          <p className='mt-6 max-w-xs text-blush/65'>{brand.positioning}</p>
        </div>
        <div data-f='col'>
          <p className={head}>Follow</p>
          <ul className='space-y-2.5'>
            {brand.instagram && <li><a href={brand.instagram} target='_blank' rel='noopener noreferrer' className={linkCls}>Instagram</a></li>}
            {brand.linkedin && <li><a href={brand.linkedin} target='_blank' rel='noopener noreferrer' className={linkCls}>LinkedIn</a></li>}
            {!brand.instagram && !brand.linkedin && <li className='text-blush/55'>Social links coming soon</li>}
          </ul>
        </div>
      </div>

      <div className='mt-16 flex items-end justify-between gap-6 border-t border-blush/15 pt-8 md:mt-24'>
        <p data-f='mark' className='font-display text-[15vw] font-light uppercase leading-[0.9] tracking-tightest md:text-[9vw]'>
          <MaskText text={mark} emClass='font-serif normal-case text-orchid' />
        </p>
        <button type='button' onClick={toTop} aria-label='Back to top' className='group mb-3 flex h-12 w-12 shrink-0 items-center justify-center border border-blush/30 transition-colors duration-500 hover:border-hot hover:text-hot md:mb-5 md:h-14 md:w-14'>
          <span aria-hidden className='font-serif text-xl transition-transform duration-500 group-hover:-translate-y-1'>↑</span>
        </button>
      </div>

      <div data-f='base' className='flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-blush/15 py-6 text-xs text-blush/60'>
        <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
        <ul className='flex gap-6'>
          <li><Link href='/privacy' className='transition-colors duration-500 hover:text-hot'>Privacy</Link></li>
          <li><Link href='/terms' className='transition-colors duration-500 hover:text-hot'>Terms</Link></li>
        </ul>
      </div>
    </footer>
  );
}
