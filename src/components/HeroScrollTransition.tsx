'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroFilm from './HeroFilm';
import { BtnLink, TextLink } from './ui';
import { Words, reduced, whenReady } from './Reveal';
import { heroContent as c } from '@/lib/homeContent';

// ONE video in ONE rounded container, as in the reference: wordmark above, headline over the
// video, supporting copy and CTAs revealing as you scroll. The footage advances with scroll
// (no restarts), the container grows slightly, and at the end the video settles into the
// plum of the next section. The pin is short (1.6 screens desktop, 1.2 mobile).
// Reduced-motion visitors, SSR and no-JS get a plain layout with everything visible.

function Wordmark() {
  return (
    <p className='whitespace-nowrap font-display text-[14.5vw] font-light uppercase leading-[0.8] tracking-tightest md:text-[13.5vw]'>
      {c.wordmark.split(' ').map((w, wi) => (
        <span key={wi} className='mr-[0.22em] inline-block'>
          {w.split('').map((ch, i) => (
            <span key={i} className='inline-block overflow-hidden align-bottom'>
              <span data-hero-letter className='inline-block'>{ch}</span>
            </span>
          ))}
        </span>
      ))}
    </p>
  );
}

function Copy() {
  return (
    <div className='grid items-end gap-6 md:grid-cols-12 md:gap-10'>
      <Words as='h1' onScroll={false} delay={0.35} text={c.headline} className='font-display text-[10.5vw] font-light leading-[0.98] tracking-tightest md:col-span-7 md:text-[4.4vw]' />
      <div className='md:col-span-4 md:col-start-9'>
        <p data-rs className='hidden text-base text-sf-cream/80 md:block [@media(max-height:760px)]:!hidden'>{c.support}</p>
        <div data-rs className='flex flex-wrap items-center gap-x-8 gap-y-4 md:mt-8'>
          {c.ctas.map((x) => (x.primary ? <BtnLink key={x.label} href={x.href}>{x.label}</BtnLink> : <TextLink key={x.label} href={x.href}>{x.label}</TextLink>))}
        </div>
      </div>
    </div>
  );
}

export default function HeroScrollTransition() {
  const root = useRef<HTMLElement>(null);
  const [cin, setCin] = useState(false);

  useEffect(() => {
    setCin(!reduced());
  }, []);

  useEffect(() => {
    if (!cin) return;
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);

    // ---- Entrance (after the intro loader) ----
    const letters = q('[data-hero-letter]');
    const fades = q('[data-hero-fade]');
    const frameIn = q('[data-hero-frame-in]');
    gsap.set(letters, { yPercent: 115 });
    gsap.set(fades, { opacity: 0, y: 22 });
    gsap.set(frameIn, { scale: 1.1, opacity: 0 });
    const intro: gsap.core.Animation[] = [];
    const off = whenReady(() => {
      intro.push(gsap.to(frameIn, { scale: 1, opacity: 1, duration: 1.6, ease: 'power3.out' }));
      intro.push(gsap.to(letters, { yPercent: 0, duration: 1.3, ease: 'power4.out', stagger: 0.05, delay: 0.25 }));
      intro.push(gsap.to(fades, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1, delay: 0.8 }));
    });

    // ---- Subtle pointer depth on the footage (desktop with a mouse) ----
    let move: ((e: MouseEvent) => void) | undefined;
    if (window.matchMedia('(pointer: fine)').matches) {
      const mouse = q('[data-hero-mouse]')[0];
      const mx = gsap.quickTo(mouse, 'x', { duration: 1.6, ease: 'power3.out' });
      const my = gsap.quickTo(mouse, 'y', { duration: 1.6, ease: 'power3.out' });
      move = (e: MouseEvent) => {
        mx((e.clientX / window.innerWidth - 0.5) * -18);
        my((e.clientY / window.innerHeight - 0.5) * -18);
      };
      window.addEventListener('mousemove', move);
    }

    // ---- One short scrubbed timeline ----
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

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: desktop ? '+=160%' : '+=120%',
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // The footage follows scroll; the single container grows a little.
        tl.to(state, { p: 1, duration: 1, onUpdate: seek }, 0)
          .fromTo(q('[data-hero-media]'), { scale: 1, yPercent: desktop ? -3 : 0 }, { scale: 1.08, yPercent: desktop ? 3 : 0, duration: 1 }, 0)
          .to(q('[data-hero-frame]'), { scale: desktop ? 1.04 : 1.025, duration: 1 }, 0);

        // Supporting copy and CTA reveal progressively as the visitor starts scrolling.
        tl.fromTo(q('[data-rs]'), { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.2, stagger: 0.1, ease: 'power3.out' }, 0.03)
          .to(q('[data-hero-cue]'), { opacity: 0, duration: 0.08 }, 0)
          .to(q('[data-hero-word]'), { yPercent: -16, opacity: 0.15, duration: 0.6 }, 0)
          .to(q('[data-hero-eyebrow]'), { opacity: 0, duration: 0.2 }, 0.1);

        // Hand-off: text clears, then the video settles into the next section's plum.
        tl.to(q('[data-hero-copy]'), { y: -24, opacity: 0, duration: 0.14, ease: 'power2.in' }, 0.7)
          .to(q('[data-hero-veil]'), { opacity: 0.5, duration: 0.25 }, 0.55)
          .to(q('[data-hero-veil]'), { opacity: 1, duration: 0.2 }, 0.8)
          .to(el, { backgroundColor: '#2A1233', duration: 0.2 }, 0.8)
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
      gsap.set([...letters, ...fades, ...frameIn], { clearProps: 'all' });
    };
  }, [cin]);

  return (
    <section
      id='top'
      ref={root}
      data-theme='dark'
      aria-label='Introduction'
      className={`grain relative flex flex-col overflow-hidden bg-sf-midnight px-6 pb-5 pt-24 text-sf-cream md:px-16 md:pb-7 md:pt-28 ${cin ? 'h-[100svh] min-h-[560px]' : 'min-h-[100svh]'}`}
    >
      <div aria-hidden className='pointer-events-none absolute inset-0 z-0' style={{ backgroundImage: 'radial-gradient(50% 45% at 85% 100%, rgba(141,75,232,0.22), transparent 70%), radial-gradient(35% 35% at 8% 0%, rgba(240,45,145,0.12), transparent 70%)' }} />

      <div data-hero-eyebrow className='relative z-10 shrink-0'>
        <p data-hero-fade className='eyebrow'>{c.eyebrow}</p>
      </div>
      <div data-hero-word aria-hidden className='relative z-0 -mb-[3vw] mt-2 shrink-0 select-none md:-mb-[3.6vw]'>
        <Wordmark />
      </div>

      <div data-hero-frame className='relative z-10 min-h-[52vh] flex-1 overflow-hidden rounded-[20px] will-change-transform md:min-h-0 md:rounded-[28px]'>
        <div data-hero-frame-in className='absolute inset-0'>
          <div data-hero-mouse className='absolute inset-0'>
            <HeroFilm {...c.video} scrub={cin} />
          </div>
          <div aria-hidden className='absolute inset-0 bg-gradient-to-t from-sf-midnight/85 via-sf-midnight/25 to-sf-midnight/30' />
          <div aria-hidden data-hero-veil className='absolute inset-0 bg-plum opacity-0' />
        </div>
        <div data-hero-copy className='absolute inset-x-0 bottom-0 z-10 p-5 md:p-10'>
          <Copy />
        </div>
      </div>

      <div data-hero-cue className='relative z-10 mt-4 shrink-0 md:mt-6'>
        <span data-hero-fade className='flex w-fit items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-sf-cream/60'>
          Scroll
          <span aria-hidden className='block h-10 w-px overflow-hidden bg-sf-cream/20'>
            <span className='scrollhint block h-full w-full bg-sf-pink' />
          </span>
        </span>
      </div>
    </section>
  );
}
