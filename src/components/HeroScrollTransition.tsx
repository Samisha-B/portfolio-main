'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroFilm from './HeroFilm';
import { AccentText } from './ScrollReveal';
import { BtnLink, TextLink } from './ui';
import { Words, reduced, whenReady } from './Reveal';
import { heroContent as c, type Beat } from '@/lib/homeContent';

// ONE continuous video. It sits in a single frame that opens from a wide window to full bleed
// while the hero is pinned. Copy "beats" appear over the footage at planned scroll positions,
// the footage advances with scroll (no restarts or jumps), and at the end the video dissolves
// into the page colour used by the next section. Native scrolling is never intercepted.
// Reduced-motion visitors, SSR and no-JS get a plain stacked layout with all copy visible.

const inset = (t: number, r: number, b: number, l: number, rad: number) => `inset(${t}px ${r}px ${b}px ${l}px round ${rad}px)`;
const T = 'font-display text-[10.5vw] font-light leading-[0.98] tracking-tightest md:text-[4.4vw]';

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

function BeatCopy({ b, first = false }: { b: Beat; first?: boolean }) {
  const fade = first ? '' : undefined;
  return (
    <div className='grid items-end gap-6 md:grid-cols-12 md:gap-10'>
      <div className='md:col-span-7'>
        {b.kicker ? <p data-bl className='eyebrow mb-4'>{b.kicker}</p> : null}
        {first ? (
          <Words as='h1' onScroll={false} delay={0.35} text={b.title} className={T} />
        ) : (
          <h2 data-bl className={T}><AccentText text={b.title} /></h2>
        )}
      </div>
      <div className='md:col-span-4 md:col-start-9'>
        <p data-bl data-hero-fade={fade} className='hidden text-base text-sf-cream/80 md:block [@media(max-height:760px)]:!hidden'>{b.text}</p>
        <div data-bl data-hero-fade={fade} className='pointer-events-auto flex flex-wrap items-center gap-x-8 gap-y-4 md:mt-8'>
          {b.ctas.map((x) => (x.primary ? <BtnLink key={x.label} href={x.href}>{x.label}</BtnLink> : <TextLink key={x.label} href={x.href}>{x.label}</TextLink>))}
        </div>
      </div>
    </div>
  );
}

// When each beat is on screen (fraction of the pinned scroll).
const WINDOWS: [number, number][] = [[0, 0.14], [0.2, 0.4], [0.4, 0.6], [0.6, 0.8], [0.8, 0.94]];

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

    // ---- Entrance (after the intro loader) ----
    const letters = q('[data-hero-letter]');
    const fades = q('[data-hero-fade]');
    const frameIn = q('[data-hero-frame-in]');
    gsap.set(letters, { yPercent: 115 });
    gsap.set(fades, { opacity: 0, y: 22 });
    gsap.set(frameIn, { scale: 1.12, opacity: 0 });
    const intro: gsap.core.Animation[] = [];
    const off = whenReady(() => {
      intro.push(gsap.to(frameIn, { scale: 1, opacity: 1, duration: 1.8, ease: 'power3.out' }));
      intro.push(gsap.to(letters, { yPercent: 0, duration: 1.3, ease: 'power4.out', stagger: 0.05, delay: 0.25 }));
      intro.push(gsap.to(fades, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1, delay: 0.9 }));
    });

    // ---- Subtle pointer depth on the footage (desktop with a mouse) ----
    let move: ((e: MouseEvent) => void) | undefined;
    if (window.matchMedia('(pointer: fine)').matches) {
      const mouse = q('[data-hero-mouse]')[0];
      const mx = gsap.quickTo(mouse, 'x', { duration: 1.6, ease: 'power3.out' });
      const my = gsap.quickTo(mouse, 'y', { duration: 1.6, ease: 'power3.out' });
      move = (e: MouseEvent) => {
        mx((e.clientX / window.innerWidth - 0.5) * -20);
        my((e.clientY / window.innerHeight - 0.5) * -20);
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
        const startClip = () => {
          const s = el.getBoundingClientRect();
          const r = slotEl.getBoundingClientRect();
          return inset(r.top - s.top, s.right - r.right, s.bottom - r.bottom, r.left - s.left, desktop ? 28 : 20);
        };
        const frame = q('[data-hero-frame]');
        const beats = q('[data-beat]');

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: desktop ? '+=450%' : '+=350%',
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Continuous: the footage follows scroll, with a slow push-in and drift.
        tl.to(state, { p: 1, duration: 1, onUpdate: seek }, 0)
          .fromTo(q('[data-hero-media]'), { scale: 1, yPercent: desktop ? -3 : 0 }, { scale: 1.08, yPercent: desktop ? 3 : 0, duration: 1 }, 0)
          .to(q('[data-hero-progress]'), { scaleY: 1, duration: 0.92 }, 0);

        // The single frame opens from a wide window to full bleed; the wordmark lifts away.
        tl.fromTo(frame, { clipPath: startClip }, { clipPath: () => inset(0, 0, 0, 0, 0), ease: 'power2.inOut', duration: 0.22 }, 0.06)
          .to(q('[data-hero-word]'), { yPercent: desktop ? -34 : -12, opacity: 0, duration: 0.2 }, 0)
          .to(q('[data-hero-eyebrow]'), { opacity: 0, duration: 0.08 }, 0)
          .to(q('[data-hero-cue]'), { opacity: 0, duration: 0.06 }, 0)
          .to(q('[data-hero-veil]'), { opacity: 0.28, duration: 0.2 }, 0.1);

        // Copy beats appear over the video at planned positions.
        WINDOWS.forEach(([s, e], i) => {
          const beat = beats[i];
          if (!beat) return;
          const lines = beat.querySelectorAll('[data-bl]');
          if (i === 0) {
            tl.to(beat, { y: -36, autoAlpha: 0, duration: 0.05, ease: 'power2.in' }, e - 0.02);
            return;
          }
          const accents = beat.querySelectorAll('[data-accent]');
          tl.fromTo(beat, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, s)
            .fromTo(lines, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.06, stagger: 0.02, ease: 'power3.out' }, s)
            .fromTo(accents, { color: '#FFF0E8' }, { color: '#F02D91', duration: 0.06 }, s + 0.04)
            .to(lines, { y: -26, opacity: 0, duration: 0.04, stagger: 0.008, ease: 'power2.in' }, e - 0.05)
            .to(beat, { autoAlpha: 0, duration: 0.01 }, e);
        });

        // Hand-off: the video dissolves into the next section's background colour.
        tl.to(el, { backgroundColor: '#2A1233', duration: 0.1 }, 0.88)
          .to(frame, { opacity: 0, duration: 0.07 }, 0.92)
          .to({}, { duration: 0 }, 1);
      });
    } catch (err) {
      console.warn('Hero scroll timeline failed; using static layout.', err);
      setCin(false);
    }

    // The hero changes height when it switches from the static to the pinned layout, so
    // every other section's scroll positions must be recalculated.
    const refresh = () => ScrollTrigger.refresh();
    const raf = requestAnimationFrame(() => requestAnimationFrame(refresh));
    const t1 = window.setTimeout(refresh, 800);
    const offRefresh = whenReady(() => window.setTimeout(refresh, 150));

    return () => {
      off();
      offRefresh();
      cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      intro.forEach((t) => t.kill());
      if (move) window.removeEventListener('mousemove', move);
      mm.revert();
      gsap.set([...letters, ...fades, ...frameIn], { clearProps: 'all' });
    };
  }, [cin]);

  if (!cin) {
    return (
      <>
        <section id='top' ref={root} data-theme='dark' aria-label='Introduction' className='grain relative flex min-h-[100svh] flex-col bg-sf-midnight px-6 pb-8 pt-24 text-sf-cream md:px-16 md:pt-28'>
          <p className='eyebrow'>{c.eyebrow}</p>
          <div aria-hidden className='-mb-[3vw] mt-2 select-none md:-mb-[3.6vw]'><Wordmark /></div>
          <div className='relative z-10 min-h-[56vh] flex-1 overflow-hidden rounded-[20px] md:rounded-[28px]'>
            <HeroFilm {...c.video} />
            <div aria-hidden className='absolute inset-0 bg-gradient-to-t from-sf-midnight/85 via-sf-midnight/25 to-sf-midnight/30' />
            <div className='absolute inset-x-0 bottom-0 p-5 md:p-10'><BeatCopy b={c.beats[0]} first /></div>
          </div>
        </section>
        <section data-theme='dark' className='bg-plum px-6 py-16 text-sf-cream md:px-16 md:py-24'>
          {c.beats.slice(1).map((b) => (
            <div key={b.title} className='border-t border-sf-cream/15 py-12'><BeatCopy b={b} /></div>
          ))}
        </section>
      </>
    );
  }

  return (
    <section id='top' ref={root} data-theme='dark' aria-label='Introduction' className='grain relative h-[100svh] min-h-[560px] overflow-hidden bg-sf-midnight text-sf-cream'>
      <div aria-hidden className='pointer-events-none absolute inset-0 z-0' style={{ backgroundImage: 'radial-gradient(50% 45% at 85% 100%, rgba(141,75,232,0.22), transparent 70%), radial-gradient(35% 35% at 8% 0%, rgba(240,45,145,0.12), transparent 70%)' }} />

      <div className='absolute inset-0 flex flex-col px-6 pb-5 pt-24 md:px-16 md:pb-7 md:pt-28'>
        <div data-hero-eyebrow className='shrink-0'>
          <p data-hero-fade className='eyebrow'>{c.eyebrow}</p>
        </div>
        <div data-hero-word aria-hidden className='relative z-0 -mb-[3vw] mt-2 shrink-0 select-none md:-mb-[3.6vw]'>
          <Wordmark />
        </div>
        <div ref={slot} className='min-h-0 flex-1' />
        <div data-hero-cue className='relative z-20 mt-4 shrink-0 md:mt-6'>
          <span data-hero-fade className='flex w-fit items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-sf-cream/60'>
            Scroll
            <span aria-hidden className='block h-10 w-px overflow-hidden bg-sf-cream/20'>
              <span className='scrollhint block h-full w-full bg-sf-pink' />
            </span>
          </span>
        </div>
      </div>

      <div data-hero-frame className='absolute inset-0 z-10'>
        <div data-hero-frame-in className='absolute inset-0'>
          <div data-hero-mouse className='absolute inset-0'>
            <HeroFilm {...c.video} scrub />
          </div>
          <div aria-hidden className='absolute inset-0 bg-gradient-to-t from-sf-midnight/85 via-sf-midnight/25 to-sf-midnight/30' />
          <div aria-hidden data-hero-veil className='absolute inset-0 bg-sf-midnight opacity-0' />
        </div>
      </div>

      <div aria-hidden className='pointer-events-none absolute bottom-24 right-6 top-24 z-30 w-px bg-sf-cream/15 md:right-10'>
        <div data-hero-progress className='h-full w-px origin-top scale-y-0 bg-sf-pink' />
      </div>

      <div className='pointer-events-none absolute inset-x-0 bottom-24 z-30 px-11 md:bottom-[8.25rem] md:px-[104px]'>
        <div className='relative'>
          {c.beats.map((b, i) => (
            <div key={b.title} data-beat={i} className={i === 0 ? 'relative' : 'absolute inset-x-0 bottom-0'}>
              <BeatCopy b={b} first={i === 0} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
