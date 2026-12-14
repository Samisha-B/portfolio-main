'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Btn } from './Interactions';
import HeroFilm from './HeroFilm';
import ScrollReveal, { AccentText } from './ScrollReveal';
import { ScrubText, Words, reduced, whenReady } from './Reveal';
import { heroContent as c, firstSection as b, statement as st } from '@/lib/homeContent';

// ONE pinned, scroll-scrubbed hero that holds three "pages":
//   1. Hero        : wordmark, headline, CTAs over a wide video frame
//   2. Studio      : the frame reshapes to a side panel, studio intro appears beside it
//   3. Statement   : the frame opens to full bleed (dimmed) and the statement appears over it
// The video's currentTime follows scroll progress, so the footage moves as you scroll and
// reverses when you scroll back. Native scrolling is never intercepted.
// Reduced-motion visitors (and SSR / no-JS) get a plain stacked layout with every word visible.

const inset = (t: number, r: number, b2: number, l: number, rad: number) => `inset(${t}px ${r}px ${b2}px ${l}px round ${rad}px)`;

function tok(text: string) {
  let it = false;
  return text.split(' ').map((raw) => {
    let w = raw;
    if (w.startsWith('*')) {
      it = true;
      w = w.slice(1);
    }
    const end = w.endsWith('*');
    if (end) w = w.slice(0, -1);
    const t = { w, it };
    if (end) it = false;
    return t;
  });
}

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

function CopyA() {
  return (
    <div className='grid items-end gap-6 md:grid-cols-12 md:gap-10'>
      <Words as='h1' onScroll={false} delay={0.35} text={c.headline} className='font-display text-[10.5vw] font-light leading-[0.98] tracking-tightest md:col-span-7 md:text-[4.4vw]' />
      <div className='md:col-span-4 md:col-start-9'>
        <p data-hero-fade className='hidden text-base text-sf-cream/80 md:block [@media(max-height:760px)]:!hidden'>{c.support}</p>
        <div data-hero-fade className='flex flex-wrap items-center gap-x-8 gap-y-4 md:mt-8'>
          <Btn href={c.primaryCta.href} tone='dark'>{c.primaryCta.label}</Btn>
          <a href={c.secondaryCta.href} className='link-u text-[11px] uppercase tracking-[0.22em]'>{c.secondaryCta.label}</a>
        </div>
      </div>
    </div>
  );
}

function PhaseB() {
  return (
    <>
      <p data-b data-reveal className='eyebrow'>{b.eyebrow}</p>
      <h2 data-b data-reveal className='mt-5 font-display text-[8.4vw] font-light leading-[1.02] tracking-tightest md:text-[3.5vw]'>
        <AccentText text={b.heading} />
      </h2>
      <p data-b data-reveal className='mt-6 hidden max-w-md text-base text-sf-cream/75 md:block'>{b.paragraphs[0]}</p>
      <ul className='mt-6 md:mt-8'>
        {b.pillars.map((p) => (
          <li key={p.n} data-b data-reveal className='flex items-baseline gap-4 border-t border-sf-cream/15 py-3 md:py-4'>
            <span className='font-serif text-lg italic text-sf-pink'>{p.n}</span>
            <span className='font-display text-xl font-light tracking-tightest md:text-2xl'>{p.title}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

function PhaseC({ cin }: { cin: boolean }) {
  const cls = 'font-display text-[10.5vw] font-light leading-[1] tracking-tightest md:max-w-[14ch] md:text-[6.2vw]';
  return (
    <>
      {cin ? (
        <h2 aria-label={st.heading.replace(/\*/g, '')} className={cls}>
          {tok(st.heading).map((t, i) => (
            <span key={i} data-cw aria-hidden className={`mr-[0.25em] inline-block ${t.it ? 'font-serif font-normal italic tracking-normal' : ''}`}>{t.w}</span>
          ))}
        </h2>
      ) : (
        <ScrubText text={st.heading} className={cls} />
      )}
      <div className='mt-8 grid gap-6 md:mt-14 md:grid-cols-12'>
        <div className='space-y-5 text-sm text-sf-cream/75 md:col-span-4 md:col-start-8 md:text-lg'>
          {st.paragraphs.map((p, i) => (
            <p key={p} data-c data-reveal className={i ? 'hidden md:block' : ''}>{p}</p>
          ))}
        </div>
      </div>
    </>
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

    // ---- Entrance (after the intro loader) ----
    const letters = q('[data-hero-letter]');
    const fades = q('[data-hero-fade]');
    const frameIn = q('[data-hero-frame-in]');
    gsap.set(letters, { yPercent: 115 });
    gsap.set(fades, { opacity: 0, y: 22 });
    gsap.set(frameIn, { scale: 1.14, opacity: 0 });
    const intro: gsap.core.Animation[] = [];
    const off = whenReady(() => {
      intro.push(gsap.to(frameIn, { scale: 1, opacity: 1, duration: 1.8, ease: 'power3.out' }));
      intro.push(gsap.to(letters, { yPercent: 0, duration: 1.3, ease: 'power4.out', stagger: 0.05, delay: 0.25 }));
      intro.push(gsap.to(fades, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1, delay: 0.9 }));
    });

    // ---- Pointer depth (desktop with a mouse) ----
    let move: ((e: MouseEvent) => void) | undefined;
    if (window.matchMedia('(pointer: fine)').matches) {
      const mouse = q('[data-hero-mouse]')[0];
      const decos = q('[data-deco]');
      const mx = gsap.quickTo(mouse, 'x', { duration: 1.6, ease: 'power3.out' });
      const my = gsap.quickTo(mouse, 'y', { duration: 1.6, ease: 'power3.out' });
      const dx = decos.map((d) => gsap.quickTo(d, 'x', { duration: 2, ease: 'power3.out' }));
      move = (e: MouseEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        mx(nx * -24);
        my(ny * -24);
        dx.forEach((f, i) => f(nx * (i ? -60 : 44)));
      };
      window.addEventListener('mousemove', move);
    }

    // ---- One scrubbed timeline for all three phases ----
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
        // Frame shapes, measured in stage pixels so they survive resizes (invalidateOnRefresh).
        const geo = () => {
          const s = el.getBoundingClientRect();
          const r = slotEl.getBoundingClientRect();
          const W = s.width;
          const H = s.height;
          return {
            start: inset(r.top - s.top, s.right - r.right, s.bottom - r.bottom, r.left - s.left, desktop ? 28 : 20),
            panel: desktop ? inset(H * 0.15, W * 0.05, H * 0.15, W * 0.54, 24) : inset(H * 0.11, W * 0.05, H * 0.52, W * 0.05, 20),
          };
        };
        const frame = q('[data-hero-frame]');
        const veil = q('[data-hero-veil]');

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: desktop ? '+=400%' : '+=300%',
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Continuous: footage follows scroll, slow push-in + drift, decorative parallax.
        tl.to(state, { p: 1, duration: 1, onUpdate: seek }, 0)
          .fromTo(q('[data-hero-media]'), { scale: 1, yPercent: desktop ? -4 : 0 }, { scale: 1.08, yPercent: desktop ? 4 : 0, duration: 1 }, 0)
          .fromTo(q('[data-deco="a"]'), { yPercent: 30 }, { yPercent: -70, duration: 1 }, 0)
          .fromTo(q('[data-deco="b"]'), { yPercent: -30 }, { yPercent: 80, duration: 1 }, 0);

        // Phase 1 -> 2: hero copy leaves, frame reshapes to a side panel, stage deepens to plum.
        tl.to(q('[data-hero-word]'), { yPercent: desktop ? -34 : -12, opacity: 0, duration: 0.3 }, 0)
          .to(q('[data-hero-eyebrow]'), { opacity: 0, duration: 0.12 }, 0)
          .to(q('[data-hero-cue]'), { opacity: 0, duration: 0.08 }, 0)
          .to(q('[data-hero-copy]'), { y: -40, opacity: 0, duration: 0.14, ease: 'power2.in' }, 0.16)
          .fromTo(frame, { clipPath: () => geo().start }, { clipPath: () => geo().panel, ease: 'power2.inOut', duration: 0.22 }, 0.2)
          .to(el, { backgroundColor: '#35104F', duration: 0.2 }, 0.2)
          .to(veil, { opacity: 0.3, duration: 0.2 }, 0.2)
          .fromTo(q('[data-b]'), { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.1, stagger: 0.025, ease: 'power3.out' }, 0.32)
          .fromTo(q('[data-b] [data-accent]'), { color: '#FFF0E8' }, { color: '#F02D91', duration: 0.1 }, 0.4);

        // Phase 2 -> 3: studio text leaves, frame opens to full bleed and dims, statement appears over it.
        tl.to(q('[data-b]'), { opacity: 0, y: -28, duration: 0.08, stagger: 0.015, ease: 'power2.in' }, 0.58)
          .to(frame, { clipPath: inset(0, 0, 0, 0, 0), ease: 'power2.inOut', duration: 0.18 }, 0.62)
          .to(veil, { opacity: 0.66, duration: 0.18 }, 0.62)
          .fromTo(q('[data-c-layer]'), { opacity: 0 }, { opacity: 1, duration: 0.06 }, 0.68)
          .fromTo(q('[data-cw]'), { opacity: 0.14 }, { opacity: 1, duration: 0.05, stagger: 0.015 }, 0.7)
          .fromTo(q('[data-c]'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.08, stagger: 0.04, ease: 'power3.out' }, 0.8);

        // Hand-off: only in the last few percent does the video fade into the next section's colour.
        tl.to(el, { backgroundColor: '#1E0B27', duration: 0.12 }, 0.88)
          .to(frame, { opacity: 0, duration: 0.06 }, 0.94)
          .to({}, { duration: 0 }, 1);
      });
    } catch (err) {
      console.warn('Hero scroll timeline failed; using static layout.', err);
      setCin(false);
    }

    // The hero changed height when it switched from the static to the pinned layout, so every
    // other section's scroll positions (gallery, services, etc.) must be recalculated.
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
    // Static layout: SSR, reduced motion, or if the timeline fails. Everything visible, no pinning.
    return (
      <>
        <section id='top' ref={root} data-theme='dark' aria-label='Introduction' className='grain relative flex min-h-[100svh] flex-col bg-sf-midnight px-6 pb-8 pt-24 text-sf-cream md:px-16 md:pt-28'>
          <p className='eyebrow'>{c.eyebrow}</p>
          <div aria-hidden className='-mb-[3vw] mt-2 select-none md:-mb-[3.6vw]'><Wordmark /></div>
          <div className='relative z-10 min-h-[56vh] flex-1 overflow-hidden rounded-[20px] md:rounded-[28px]'>
            <HeroFilm {...c.video} />
            <div aria-hidden className='absolute inset-0 bg-gradient-to-t from-sf-midnight/85 via-sf-midnight/20 to-sf-midnight/30' />
            <div className='absolute inset-x-0 bottom-0 p-5 md:p-10'><CopyA /></div>
          </div>
        </section>
        <section data-theme='dark' className='bg-sf-plum px-6 py-24 text-sf-cream md:px-16 md:py-36'>
          <ScrollReveal className='max-w-2xl'><PhaseB /></ScrollReveal>
        </section>
        <section data-theme='dark' className='bg-sf-plum px-6 pb-24 text-sf-cream md:px-16 md:pb-36'>
          <PhaseC cin={false} />
        </section>
      </>
    );
  }

  return (
    <section id='top' ref={root} data-theme='dark' aria-label='Introduction' className='grain relative h-[100svh] min-h-[560px] overflow-hidden bg-sf-midnight text-sf-cream'>
      <div aria-hidden className='pointer-events-none absolute inset-0 z-0' style={{ backgroundImage: 'radial-gradient(50% 45% at 85% 100%, rgba(141,75,232,0.22), transparent 70%), radial-gradient(35% 35% at 8% 0%, rgba(240,45,145,0.12), transparent 70%)' }} />
      <div aria-hidden data-deco='a' className='pointer-events-none absolute right-[4vw] top-[20vh] z-0 h-[24vw] w-[24vw] rounded-full border border-sf-violet/30' />
      <div aria-hidden data-deco='b' className='pointer-events-none absolute bottom-[8vh] left-[3vw] z-0 h-[12vw] w-[12vw] rounded-full border border-sf-pink/25' />

      <div className='absolute inset-0 flex flex-col px-6 pb-5 pt-24 md:px-16 md:pb-7 md:pt-28'>
        <div data-hero-eyebrow className='shrink-0'>
          <p data-hero-fade className='eyebrow'>{c.eyebrow}</p>
        </div>
        <div data-hero-word aria-hidden className='relative z-0 -mb-[3vw] mt-2 shrink-0 select-none md:-mb-[3.6vw]'>
          <Wordmark />
        </div>
        <div ref={slot} className='relative z-20 min-h-0 flex-1'>
          <div data-hero-copy className='absolute inset-x-0 bottom-0 p-5 md:p-10'>
            <CopyA />
          </div>
        </div>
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
          <div aria-hidden className='absolute inset-0 bg-gradient-to-t from-sf-midnight/85 via-sf-midnight/20 to-sf-midnight/30' />
          <div aria-hidden data-hero-veil className='absolute inset-0 bg-sf-plum opacity-0' />
        </div>
      </div>

      <div className='pointer-events-none absolute inset-0 z-30 px-6 md:px-16'>
        <div className='flex h-full flex-col justify-end pb-10 md:w-[46vw] md:justify-center md:pb-0'>
          <PhaseB />
        </div>
      </div>

      <div data-c-layer className='pointer-events-none absolute inset-0 z-30 flex flex-col justify-center px-6 md:px-16'>
        <PhaseC cin />
      </div>
    </section>
  );
}
