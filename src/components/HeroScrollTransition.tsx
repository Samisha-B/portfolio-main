'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroFilm from './HeroFilm';
import { BtnLink } from './ui';
import { reduced, whenReady } from './Reveal';
import { heroContent as c } from '@/lib/homeContent';

// Art-directed scroll film. Typography and footage never share pixels.
//
//  1. Nav, then the label row + hairline, then the oversized wordmark, then the video window
//     (its own block beneath the type) reveal in that order.
//  2. Scrolling opens the SAME video element from its window to a near full-screen frame. It grows
//     over the wordmark area, so no text ever sits on top of footage. Footage time follows scroll.
//  3. An opaque plum panel then rises from the bottom and carries the positioning statement,
//     the tagline and the CTA line by line. The video above it stays clean.
// Reduced-motion visitors get a static stacked layout.

const inset = (t: number, r: number, b: number, l: number, rad: number) => `inset(${t}px ${r}px ${b}px ${l}px round ${rad}px)`;
const cta = c.story.cta;
const LABEL = 'Creative Digital Studio';

function Wordmark() {
  return (
    <p className='flex w-full justify-between whitespace-nowrap font-display text-[14.5vw] font-light uppercase leading-[1] tracking-tightest md:text-[13.5vw]'>
      {c.wordmark.split(' ').map((w, wi) => (
        <span key={wi} className='inline-block'>
          {w.split('').map((ch, i) => (
            <span key={i} className='inline-block overflow-hidden pb-[0.05em] align-bottom'>
              <span data-hero-letter className='inline-block'>{ch}</span>
            </span>
          ))}
        </span>
      ))}
    </p>
  );
}

function Mask({ children, attr }: { children: React.ReactNode; attr: 'data-st' | 'data-tg' }) {
  const p = { [attr]: '' } as Record<string, string>;
  return (
    <span className='block overflow-hidden pb-[0.08em]'>
      <span {...p} className='block'>{children}</span>
    </span>
  );
}

function Statement() {
  return (
    <h2 aria-label='We build brands, digital experiences and smarter systems.' className='font-display text-[8.6vw] font-light uppercase leading-[1.02] tracking-tightest md:text-[4.3vw]'>
      <Mask attr='data-st'>We build brands,</Mask>
      <Mask attr='data-st'>digital experiences</Mask>
      <Mask attr='data-st'><span aria-hidden className='font-serif font-normal normal-case italic tracking-normal text-hot'>&amp;</span> smarter systems.</Mask>
    </h2>
  );
}

function Tagline() {
  return (
    <p aria-label='You Grow. We Handle.' className='font-serif text-[9.5vw] italic leading-[1.05] md:text-[3.2vw]'>
      <Mask attr='data-tg'>You Grow.</Mask>
      <Mask attr='data-tg'><span className='text-hot'>We Handle.</span></Mask>
    </p>
  );
}

function LabelRow() {
  return (
    <div className='flex items-center justify-between gap-6'>
      <p data-hero-fade className='eyebrow'>{LABEL}</p>
      <span data-hero-fade className='flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-peach/70'>
        Scroll
        <span aria-hidden className='block h-6 w-px overflow-hidden bg-peach/25'>
          <span className='scrollhint block h-full w-full bg-hot' />
        </span>
      </span>
    </div>
  );
}

export default function HeroScrollTransition() {
  const root = useRef<HTMLElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const [cin, setCin] = useState(false);

  useEffect(() => {
    setCin(!reduced());
  }, []);

  useEffect(() => {
    if (!cin) return;
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;
    const slotEl = slot.current;
    if (!el || !slotEl) return;
    const q = gsap.utils.selector(el);

    // ---- Entrance, after the intro loader: nav (handled in CSS) > label > wordmark > video ----
    const letters = q('[data-hero-letter]');
    const fades = q('[data-hero-fade]');
    const rule = q('[data-hero-rule]');
    const frameIn = q('[data-hero-frame-in]');
    gsap.set(letters, { yPercent: 115 });
    gsap.set(fades, { opacity: 0, y: 18 });
    gsap.set(rule, { scaleX: 0, transformOrigin: 'left center' });
    gsap.set(frameIn, { y: 48, scale: 1.05, opacity: 0 });
    const intro: gsap.core.Animation[] = [];
    const off = whenReady(() => {
      intro.push(gsap.to(fades, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12, delay: 0.35 }));
      intro.push(gsap.to(rule, { scaleX: 1, duration: 1.4, ease: 'power3.inOut', delay: 0.4 }));
      intro.push(gsap.to(letters, { yPercent: 0, duration: 1.3, ease: 'power4.out', stagger: 0.05, delay: 0.6 }));
      intro.push(gsap.to(frameIn, { y: 0, scale: 1, opacity: 1, duration: 1.5, ease: 'power3.out', delay: 1.0 }));
    });

    // ---- Subtle pointer depth on the footage (desktop with a mouse) ----
    let move: ((e: MouseEvent) => void) | undefined;
    if (window.matchMedia('(pointer: fine)').matches) {
      const mouse = q('[data-hero-mouse]')[0];
      const mx = gsap.quickTo(mouse, 'x', { duration: 1.6, ease: 'power3.out' });
      const my = gsap.quickTo(mouse, 'y', { duration: 1.6, ease: 'power3.out' });
      move = (e: MouseEvent) => {
        mx((e.clientX / window.innerWidth - 0.5) * -14);
        my((e.clientY / window.innerHeight - 0.5) * -14);
      };
      window.addEventListener('mousemove', move);
    }

    // ---- One scrubbed timeline ----
    const mm = gsap.matchMedia();
    try {
      mm.add({ desktop: '(min-width: 768px)', mobile: '(max-width: 767px)' }, (mctx) => {
        const desktop = !!mctx.conditions?.desktop;
        const video = el.querySelector('video') as HTMLVideoElement | null;
        const state = { p: 0 };
        const seek = () => {
          if (!video || !video.duration) return;
          const t = state.p * (video.duration - 0.05);
          if (Math.abs(video.currentTime - t) > 0.016) video.currentTime = t;
        };
        // The window starts exactly where the layout reserves its slot, beneath the wordmark.
        const startClip = () => {
          const sr = el.getBoundingClientRect();
          const lr = slotEl.getBoundingClientRect();
          return inset(lr.top - sr.top, sr.right - lr.right, sr.bottom - lr.bottom, lr.left - sr.left, desktop ? 28 : 20);
        };
        const m = desktop ? 16 : 10;
        const endClip = inset(m, m, m, m, desktop ? 24 : 18);

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: desktop ? '+=320%' : '+=260%',
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Footage follows scroll; the media drifts slower than the foreground.
        tl.to(state, { p: 1, duration: 1, onUpdate: seek }, 0)
          .fromTo(q('[data-hero-media]'), { scale: 1, yPercent: -3 }, { scale: 1.08, yPercent: 4, duration: 1 }, 0);

        // The window grows over the type area (it sits above it, so type is covered, never overlaid).
        tl.fromTo(q('[data-hero-frame]'), { clipPath: startClip }, { clipPath: endClip, ease: 'power2.inOut', duration: 0.22 }, 0.02)
          .to(q('[data-hero-top]'), { yPercent: -18, opacity: 0, duration: 0.2, ease: 'power2.in' }, 0.02);

        // Beat: a clean, unobstructed view of the footage, then the plum panel rises.
        const sheet = q('[data-hero-sheet]');
        tl.fromTo(sheet, { yPercent: 100 }, { yPercent: 0, ease: 'power3.out', duration: 0.2 }, 0.42)
          .fromTo(q('[data-hero-sheet-in]'), { yPercent: 8 }, { yPercent: -3, duration: 0.5 }, 0.42)
          .fromTo(q('[data-st]'), { yPercent: 115 }, { yPercent: 0, duration: 0.09, stagger: 0.035, ease: 'power3.out' }, 0.54)
          .fromTo(q('[data-tg]'), { yPercent: 115 }, { yPercent: 0, duration: 0.09, stagger: 0.04, ease: 'power3.out' }, 0.68)
          .fromTo(q('[data-hero-cta]'), { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.08, ease: 'power3.out' }, 0.8)
          .to({}, { duration: 0 }, 1);
      });
    } catch (err) {
      console.warn('Hero scroll timeline failed; using static layout.', err);
      setCin(false);
    }

    return () => {
      off();
      intro.forEach((t) => t.kill());
      if (move) window.removeEventListener('mousemove', move);
      mm.revert();
      gsap.set([...letters, ...fades, ...rule, ...frameIn], { clearProps: 'all' });
    };
  }, [cin]);

  if (!cin) {
    return (
      <>
        <section id='top' ref={root} data-theme='dark' aria-label='Introduction' className='relative bg-ink px-6 pb-8 pt-24 text-peach md:px-16 md:pt-28'>
          <h1 className='sr-only'>Sang Froid: creative digital studio</h1>
          <LabelRow />
          <div className='mt-3 h-px w-full bg-peach/20' />
          <div aria-hidden className='mt-5 select-none md:mt-6'><Wordmark /></div>
          <div className='mt-5 h-[56vh] min-h-[320px] overflow-hidden rounded-[20px] md:rounded-[28px]'>
            <div className='relative h-full w-full'><HeroFilm {...c.video} /></div>
          </div>
        </section>
        <section data-theme='dark' className='bg-ink px-6 pb-20 pt-6 text-peach md:px-16 md:pb-28'>
          <div className='grid gap-8 md:grid-cols-12 md:gap-10'>
            <div className='md:col-span-8'><Statement /></div>
            <div className='flex flex-col gap-8 md:col-span-4 md:border-l md:border-peach/15 md:pl-10'>
              <Tagline />
              <div><BtnLink tone='accent' href={cta.href}>{cta.label}</BtnLink></div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <section id='top' ref={root} data-theme='dark' aria-label='Introduction' className='relative flex h-[100svh] min-h-[600px] flex-col overflow-hidden bg-ink text-peach'>
      <h1 className='sr-only'>Sang Froid: creative digital studio</h1>
      <div aria-hidden className='pointer-events-none absolute inset-0 z-0' style={{ backgroundImage: 'radial-gradient(55% 50% at 90% 100%, rgba(86,33,86,0.7), transparent 70%), radial-gradient(40% 40% at 4% 0%, rgba(129,46,163,0.18), transparent 70%)' }} />

      <div data-hero-top className='relative z-0 px-6 pt-24 md:px-16 md:pt-28'>
        <LabelRow />
        <div data-hero-rule className='mt-3 h-px w-full bg-peach/20' />
        <div aria-hidden className='mt-5 select-none md:mt-6'><Wordmark /></div>
      </div>

      <div ref={slot} aria-hidden className='mx-6 mb-5 mt-5 min-h-[160px] flex-1 md:mx-16 md:mb-7 md:mt-6' />

      <div data-hero-frame className='absolute inset-0 z-10'>
        <div data-hero-frame-in className='absolute inset-0'>
          <div data-hero-mouse className='absolute inset-0'>
            <HeroFilm {...c.video} scrub />
          </div>
        </div>
      </div>

      <div data-hero-sheet className='absolute inset-x-0 bottom-0 z-30 h-[60svh] min-h-[380px] rounded-t-[24px] border-t border-peach/10 bg-ink md:h-[50svh] md:rounded-t-[32px]' style={{ backgroundImage: 'radial-gradient(50% 70% at 100% 100%, rgba(86,33,86,0.75), transparent 70%), radial-gradient(35% 50% at 0% 0%, rgba(129,46,163,0.18), transparent 70%)' }}>
        <div data-hero-sheet-in className='h-full px-6 pb-8 pt-8 md:px-16 md:pb-10 md:pt-12'>
          <div className='grid h-full gap-6 md:grid-cols-12 md:gap-10'>
            <div className='md:col-span-8'><Statement /></div>
            <div className='flex flex-col justify-between gap-6 md:col-span-4 md:border-l md:border-peach/15 md:pl-10'>
              <Tagline />
              <div data-hero-cta><BtnLink tone='accent' href={cta.href}>{cta.label}</BtnLink></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
