'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroFilm from './HeroFilm';
import { BtnLink } from './ui';
import { reduced, whenReady } from './Reveal';
import { heroContent as c } from '@/lib/homeContent';

// The original cinematic scroll film, restored. One pinned timeline:
//   - the video window opens from its block (beneath the wordmark) to full bleed, corners squaring off
//   - footage time follows scroll
//   - Scene A (first headline), Scene B (second headline, then paragraph one, then paragraph two) and
//     Scene C (three lines, then the CTA) reveal in order over the footage
// The video carries no overlay, tint or veil. Each piece of copy sits on its own compact solid plum
// panel so it stays readable on any frame. Nothing is added after the video.
// Reduced-motion visitors get a static layout.

const inset = (t: number, r: number, b: number, l: number, rad: number) => `inset(${t}px ${r}px ${b}px ${l}px round ${rad}px)`;
const s = c.story;
const panel = 'bg-ink border border-peach/10';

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

function Line({ text, className, accent }: { text: string; className: string; accent: string }) {
  return (
    <h2 aria-label={text.replace(/\*/g, '')} className={className}>
      {tok(text).map((t, i) => (
        <span key={i} aria-hidden data-w className={`mr-[0.25em] inline-block last:mr-0 ${t.it ? `font-serif font-normal italic tracking-normal ${accent}` : ''}`}>{t.w}</span>
      ))}
    </h2>
  );
}

function Wordmark() {
  return (
    <p className='whitespace-nowrap font-display text-[14.5vw] font-light uppercase leading-[1] tracking-tightest md:text-[13.5vw]'>
      {c.wordmark.split(' ').map((w, wi) => (
        <span key={wi} className='mr-[0.22em] inline-block last:mr-0'>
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

function LabelRow() {
  return (
    <div className='flex items-center justify-between gap-6'>
      <p data-hero-fade className='eyebrow'>{c.eyebrow}</p>
      <span data-hero-fade className='flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-peach/70'>
        Scroll
        <span aria-hidden className='block h-6 w-px overflow-hidden bg-peach/25'>
          <span className='scrollhint block h-full w-full bg-hot' />
        </span>
      </span>
    </div>
  );
}

const A = 'font-display text-[10vw] font-light leading-[1.02] tracking-tightest md:text-[5.2vw] max-w-[14ch]';
const B = 'font-display text-[9vw] font-light leading-[1.02] tracking-tightest md:text-[4.2vw] max-w-[14ch]';
const C = 'font-display text-[9vw] font-light leading-[1.05] tracking-tightest md:text-[4.8vw]';
const wipe0 = 'inset(0% 100% 0% 0% round 20px)';
const wipe1 = 'inset(0% 0% 0% 0% round 20px)';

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

    // ---- Entrance (after the intro loader): label, rule, wordmark, video window ----
    const letters = q('[data-hero-letter]');
    const fades = q('[data-hero-fade]');
    const rule = q('[data-hero-rule]');
    const frameIn = q('[data-hero-frame-in]');
    gsap.set(letters, { yPercent: 115 });
    gsap.set(fades, { opacity: 0, y: 18 });
    gsap.set(rule, { scaleX: 0, transformOrigin: 'left center' });
    gsap.set(frameIn, { scale: 1.08, opacity: 0 });
    const intro: gsap.core.Animation[] = [];
    const off = whenReady(() => {
      intro.push(gsap.to(fades, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12, delay: 0.35 }));
      intro.push(gsap.to(rule, { scaleX: 1, duration: 1.4, ease: 'power3.inOut', delay: 0.4 }));
      intro.push(gsap.to(letters, { yPercent: 0, duration: 1.3, ease: 'power4.out', stagger: 0.05, delay: 0.55 }));
      intro.push(gsap.to(frameIn, { scale: 1, opacity: 1, duration: 1.6, ease: 'power3.out', delay: 0.9 }));
    });

    // ---- Subtle pointer depth on the footage (desktop with a mouse) ----
    let move: ((e: MouseEvent) => void) | undefined;
    if (window.matchMedia('(pointer: fine)').matches) {
      const mouse = q('[data-hero-mouse]')[0];
      const mx = gsap.quickTo(mouse, 'x', { duration: 1.6, ease: 'power3.out' });
      const my = gsap.quickTo(mouse, 'y', { duration: 1.6, ease: 'power3.out' });
      move = (e: MouseEvent) => {
        mx((e.clientX / window.innerWidth - 0.5) * -16);
        my((e.clientY / window.innerHeight - 0.5) * -16);
      };
      window.addEventListener('mousemove', move);
    }

    // ---- One scrubbed timeline (original positions and durations) ----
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
        // The window starts in the block reserved beneath the wordmark: no overlap with the letters.
        const startClip = () => {
          const sr = el.getBoundingClientRect();
          const lr = slotEl.getBoundingClientRect();
          return inset(lr.top - sr.top, sr.right - lr.right, sr.bottom - lr.bottom, lr.left - sr.left, desktop ? 28 : 20);
        };
        const scn = (k: string) => el.querySelector(`[data-scene="${k}"]`) as HTMLElement;
        const words = (n: HTMLElement) => n.querySelectorAll('[data-w]');
        const par = (n: HTMLElement) => n.querySelector('[data-par]') as HTMLElement;
        const pn = (n: HTMLElement) => n.querySelector('[data-pn]') as HTMLElement;

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: desktop ? '+=360%' : '+=280%',
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Footage follows scroll; the media drifts slower than the foreground copy.
        tl.to(state, { p: 1, duration: 1, onUpdate: seek }, 0)
          .fromTo(q('[data-hero-media]'), { scale: 1, yPercent: -4 }, { scale: 1.1, yPercent: 5, duration: 1 }, 0);

        // The single video window opens to full bleed; corners square off; the wordmark block lifts away
        // underneath it (the video covers it, so letters never sit on footage).
        tl.fromTo(q('[data-hero-frame]'), { clipPath: startClip }, { clipPath: inset(0, 0, 0, 0, 0), ease: 'power2.inOut', duration: 0.18 }, 0.02)
          .to(q('[data-hero-top]'), { yPercent: -22, opacity: 0, duration: 0.18, ease: 'power2.in' }, 0);

        // Scene A: first headline, rising in word by word.
        const a = scn('a');
        const pa = pn(a);
        tl.fromTo(a, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, 0.14)
          .fromTo(pa, { clipPath: wipe0 }, { clipPath: wipe1, duration: 0.06, ease: 'power3.out' }, 0.14)
          .fromTo(words(a), { y: 55, opacity: 0 }, { y: 0, opacity: 1, duration: 0.07, stagger: 0.014, ease: 'power3.out' }, 0.15)
          .fromTo(par(a), { yPercent: 6 }, { yPercent: -6, duration: 0.22 }, 0.14)
          .to([...words(a), pa], { y: -30, opacity: 0, duration: 0.05, stagger: 0.006, ease: 'power2.in' }, 0.27)
          .to(a, { autoAlpha: 0, duration: 0.01 }, 0.33);

        // Scene B: second headline from the side, then the two supporting paragraphs one by one.
        const b = scn('b');
        const pb = pn(b);
        const b3 = q('[data-b3]');
        const b4 = q('[data-b4]');
        tl.fromTo(b, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, 0.35)
          .fromTo(pb, { clipPath: wipe0 }, { clipPath: wipe1, duration: 0.06, ease: 'power3.out' }, 0.35)
          .fromTo(words(b), { x: -90, opacity: 0 }, { x: 0, opacity: 1, duration: 0.07, stagger: 0.014, ease: 'power3.out' }, 0.36)
          .fromTo(b3, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.07, ease: 'power3.out' }, 0.41)
          .fromTo(b4, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.07, ease: 'power3.out' }, 0.48)
          .fromTo(par(b), { yPercent: 5 }, { yPercent: -5, duration: 0.3 }, 0.35)
          .to([...words(b), pb, ...b3, ...b4], { opacity: 0, y: -26, duration: 0.05, stagger: 0.004, ease: 'power2.in' }, 0.6)
          .to(b, { autoAlpha: 0, duration: 0.01 }, 0.66);

        // Scene C: three lines from alternating sides, then the CTA. It holds as the pin releases.
        const cc = scn('c');
        const cw = words(cc);
        tl.fromTo(cc, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, 0.68)
          .fromTo(cw[0], { x: -110, opacity: 0 }, { x: 0, opacity: 1, duration: 0.07, ease: 'power3.out' }, 0.68)
          .fromTo(cw[1], { x: 110, opacity: 0 }, { x: 0, opacity: 1, duration: 0.07, ease: 'power3.out' }, 0.73)
          .fromTo(cw[2], { x: -110, opacity: 0 }, { x: 0, opacity: 1, duration: 0.07, ease: 'power3.out' }, 0.78)
          .fromTo(cw[3], { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.07, ease: 'power3.out' }, 0.84)
          .fromTo(par(cc), { yPercent: 5 }, { yPercent: -5, duration: 0.3 }, 0.68)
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
        <section id='top' ref={root} data-theme='dark' aria-label='Introduction' className='relative bg-ink px-6 pb-10 pt-24 text-peach md:px-16 md:pt-28'>
          <h1 className='sr-only'>Sang Froid</h1>
          <LabelRow />
          <div className='mt-3 h-px w-full bg-peach/20' />
          <div aria-hidden className='mt-5 select-none md:mt-6'><Wordmark /></div>
          <div className='relative mt-5 h-[56vh] min-h-[320px] overflow-hidden rounded-[20px] md:rounded-[28px]'>
            <HeroFilm {...c.video} />
            <div className={`absolute bottom-4 left-4 right-4 w-fit max-w-full rounded-[18px] px-5 py-4 md:bottom-8 md:left-8 md:px-8 md:py-6 ${panel}`}><Line text={s.a} className={A} accent='text-hot' /></div>
          </div>
        </section>
        <section data-theme='dark' className='bg-ink px-6 pb-20 text-peach md:px-16 md:pb-28'>
          <Line text={s.b} className={B} accent='text-hot' />
          <div className='mt-8 max-w-md space-y-5 text-lg text-peach/80'><p>{s.p1}</p><p>{s.p2}</p></div>
          <div className='mt-12 font-display text-3xl font-light tracking-tightest md:text-5xl'>{s.lines.map((l) => <p key={l}>{l}</p>)}</div>
          <div className='mt-10'><BtnLink tone='accent' href={s.cta.href}>{s.cta.label}</BtnLink></div>
        </section>
      </>
    );
  }

  return (
    <section id='top' ref={root} data-theme='dark' aria-label='Introduction' className='relative flex h-[100svh] min-h-[600px] flex-col overflow-hidden bg-ink text-peach'>
      <h1 className='sr-only'>Sang Froid</h1>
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

      <div className='pointer-events-none absolute inset-0 z-30 px-6 md:px-16'>
        <div data-scene='a' className='absolute inset-0 flex items-end px-6 pb-[12vh] md:items-center md:px-16 md:pb-0'>
          <div data-par>
            <div data-pn className={`w-fit max-w-[92vw] rounded-[20px] px-5 py-4 md:px-9 md:py-7 ${panel}`}><Line text={s.a} className={A} accent='text-hot' /></div>
          </div>
        </div>

        <div data-scene='b' className='absolute inset-0 px-6 md:px-16'>
          <div data-par className='flex h-full flex-col justify-between pb-16 pt-28 md:flex-row md:items-end md:justify-between md:gap-16 md:pb-[12vh] md:pt-0'>
            <div data-pn className={`w-fit max-w-[92vw] rounded-[20px] px-5 py-4 md:px-9 md:py-7 ${panel}`}><Line text={s.b} className={B} accent='text-hot' /></div>
            <div className='max-w-sm space-y-3 text-sm text-peach md:max-w-md md:space-y-4 md:text-lg'>
              <p data-b3 className={`rounded-[16px] px-5 py-4 ${panel}`}>{s.p1}</p>
              <p data-b4 className={`rounded-[16px] px-5 py-4 ${panel}`}>{s.p2}</p>
            </div>
          </div>
        </div>

        <div data-scene='c' className='absolute inset-0 flex flex-col justify-center px-6 md:px-16'>
          <div data-par className='flex flex-col items-start gap-2 md:gap-3'>
            {s.lines.map((l) => <div key={l} data-w className={`${C} rounded-[16px] px-5 py-2 md:px-8 md:py-3 ${panel}`}>{l}</div>)}
            <div data-w className='pointer-events-auto mt-5 md:mt-8'>
              <BtnLink tone='accent' href={s.cta.href}>{s.cta.label}</BtnLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
