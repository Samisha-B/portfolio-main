'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroFilm from './HeroFilm';
import { BtnLink } from './ui';
import { reduced, whenReady } from './Reveal';
import { heroContent as c } from '@/lib/homeContent';

// One unified scroll film. The oversized SANG FROID sits IN FRONT of a rounded video window
// (so no letter is ever clipped by it). Scrolling opens the same single video element to full
// bleed, the corners square off, the wordmark lifts away, and the studio story is revealed over
// the footage in order. Footage time follows scroll. At the end the video settles into the
// page ink colour used by the next section. Reduced-motion visitors get a static layout.

const inset = (t: number, r: number, b: number, l: number, rad: number) => `inset(${t}px ${r}px ${b}px ${l}px round ${rad}px)`;
const s = c.story;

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
        <span key={i} aria-hidden data-w className={`mr-[0.25em] inline-block ${t.it ? `font-serif font-normal italic tracking-normal ${accent}` : ''}`}>{t.w}</span>
      ))}
    </h2>
  );
}

function Wordmark() {
  return (
    <p className='whitespace-nowrap font-display text-[14.5vw] font-light uppercase leading-[1] tracking-tightest md:text-[13.5vw]'>
      {c.wordmark.split(' ').map((w, wi) => (
        <span key={wi} className='mr-[0.22em] inline-block'>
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

const A = 'font-display text-[12vw] font-light leading-[1] tracking-tightest md:text-[6.6vw] max-w-[13ch]';
const B = 'font-display text-[10.5vw] font-light leading-[1] tracking-tightest md:text-[4.8vw] max-w-[14ch]';
const C = 'font-display text-[10.5vw] font-light leading-[1.02] tracking-tightest md:text-[5.6vw]';

export default function HeroScrollTransition() {
  const root = useRef<HTMLElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const [cin, setCin] = useState(false);

  useEffect(() => {
    setCin(!reduced());
  }, []);

  useEffect(() => {
    if (!cin) return;
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;
    const wordEl = wordRef.current;
    if (!el || !wordEl) return;
    const q = gsap.utils.selector(el);

    // ---- Entrance (after the intro loader) ----
    const letters = q('[data-hero-letter]');
    const fades = q('[data-hero-fade]');
    const frameIn = q('[data-hero-frame-in]');
    gsap.set(letters, { yPercent: 115 });
    gsap.set(fades, { opacity: 0, y: 22 });
    gsap.set(frameIn, { scale: 1.08, opacity: 0 });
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
        mx((e.clientX / window.innerWidth - 0.5) * -16);
        my((e.clientY / window.innerHeight - 0.5) * -16);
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
        // The window starts about 55% of the way down the wordmark, so the letters overlap the
        // video's top edge but are drawn in front of it.
        const startClip = () => {
          const sr = el.getBoundingClientRect();
          const wr = wordEl.getBoundingClientRect();
          const padX = desktop ? 64 : 24;
          return inset(wr.top - sr.top + wr.height * 0.55, padX, desktop ? 28 : 20, padX, desktop ? 28 : 20);
        };
        const scn = (k: string) => el.querySelector(`[data-scene="${k}"]`) as HTMLElement;
        const words = (n: HTMLElement) => n.querySelectorAll('[data-w]');
        const par = (n: HTMLElement) => n.querySelector('[data-par]') as HTMLElement;
        const veil = q('[data-hero-veil]');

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
          .fromTo(q('[data-hero-media]'), { scale: 1, yPercent: -4 }, { scale: 1.1, yPercent: 5, duration: 1 }, 0)
          .fromTo(q('[data-deco="a"]'), { yPercent: 20 }, { yPercent: -80, duration: 1 }, 0)
          .fromTo(q('[data-deco="b"]'), { yPercent: 60 }, { yPercent: -90, duration: 1 }, 0)
          .to(q('[data-deco="b"]'), { opacity: 1, duration: 0.12 }, 0.2);

        // The single video window opens to full bleed; corners square off; wordmark lifts away.
        tl.fromTo(q('[data-hero-frame]'), { clipPath: startClip }, { clipPath: inset(0, 0, 0, 0, 0), ease: 'power2.inOut', duration: 0.18 }, 0.02)
          .to(veil, { opacity: 0.5, duration: 0.18 }, 0.02)
          .to(wordEl, { yPercent: -45, opacity: 0, duration: 0.18, ease: 'power2.in' }, 0)
          .to(q('[data-hero-eyebrow]'), { opacity: 0, duration: 0.08 }, 0)
          .to(q('[data-hero-cue]'), { opacity: 0, duration: 0.05 }, 0);

        // Scene A: first headline, rising in word by word.
        const a = scn('a');
        tl.fromTo(a, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, 0.14)
          .fromTo(words(a), { y: 55, opacity: 0 }, { y: 0, opacity: 1, duration: 0.07, stagger: 0.014, ease: 'power3.out' }, 0.14)
          .fromTo(par(a), { yPercent: 6 }, { yPercent: -6, duration: 0.22 }, 0.14)
          .to(words(a), { y: -30, opacity: 0, duration: 0.05, stagger: 0.006, ease: 'power2.in' }, 0.27)
          .to(a, { autoAlpha: 0, duration: 0.01 }, 0.33);

        // Scene B: second headline from the side, then the two supporting paragraphs one by one.
        const b = scn('b');
        const b3 = q('[data-b3]');
        const b4 = q('[data-b4]');
        tl.fromTo(b, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, 0.35)
          .fromTo(words(b), { x: -90, opacity: 0 }, { x: 0, opacity: 1, duration: 0.07, stagger: 0.014, ease: 'power3.out' }, 0.35)
          .fromTo(b3, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.07, ease: 'power3.out' }, 0.41)
          .fromTo(b4, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.07, ease: 'power3.out' }, 0.48)
          .fromTo(par(b), { yPercent: 5 }, { yPercent: -5, duration: 0.3 }, 0.35)
          .to([...words(b), ...b3, ...b4], { opacity: 0, y: -26, duration: 0.05, stagger: 0.004, ease: 'power2.in' }, 0.6)
          .to(b, { autoAlpha: 0, duration: 0.01 }, 0.66);

        // Scene C: three lines from alternating sides, then the CTA. It holds as the pin releases.
        const cc = scn('c');
        const cw = words(cc);
        tl.fromTo(cc, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, 0.68)
          .fromTo(cw[0], { x: -110, opacity: 0 }, { x: 0, opacity: 1, duration: 0.07, ease: 'power3.out' }, 0.68)
          .fromTo(cw[1], { x: 110, opacity: 0 }, { x: 0, opacity: 1, duration: 0.07, ease: 'power3.out' }, 0.73)
          .fromTo(cw[2], { x: -110, opacity: 0 }, { x: 0, opacity: 1, duration: 0.07, ease: 'power3.out' }, 0.78)
          .fromTo(cw[3], { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.07, ease: 'power3.out' }, 0.84)
          .fromTo(par(cc), { yPercent: 5 }, { yPercent: -5, duration: 0.3 }, 0.68);

        // Hand-off: the footage settles into the ink colour of the next section.
        tl.to(veil, { opacity: 1, duration: 0.1 }, 0.9)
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

  if (!cin) {
    return (
      <>
        <section id='top' ref={root} data-theme='dark' aria-label='Introduction' className='grain relative bg-ink px-6 pb-10 pt-24 text-ivory md:px-16 md:pt-28'>
          <p className='eyebrow'>{c.eyebrow}</p>
          <div aria-hidden className='relative z-20 mt-3 select-none'><Wordmark /></div>
          <div className='relative z-10 -mt-[5vw] h-[60vh] min-h-[360px] overflow-hidden rounded-[20px] md:rounded-[28px]'>
            <HeroFilm {...c.video} />
            <div aria-hidden className='absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-ink/40' />
            <div className='absolute inset-x-0 bottom-0 p-5 md:p-10'><Line text={s.a} className={A} accent='text-butter' /></div>
          </div>
        </section>
        <section data-theme='dark' className='bg-ink px-6 pb-20 text-ivory md:px-16 md:pb-28'>
          <Line text={s.b} className={B} accent='text-butter' />
          <div className='mt-8 max-w-md space-y-5 text-lg text-ivory/80'><p>{s.p1}</p><p>{s.p2}</p></div>
          <div className='mt-12 font-display text-3xl font-light tracking-tightest md:text-5xl'>{s.lines.map((l) => <p key={l}>{l}</p>)}</div>
          <div className='mt-10'><BtnLink tone='accent' href={s.cta.href}>{s.cta.label}</BtnLink></div>
        </section>
      </>
    );
  }

  return (
    <section id='top' ref={root} data-theme='dark' aria-label='Introduction' className='grain relative h-[100svh] min-h-[560px] overflow-hidden bg-ink text-ivory'>
      <div aria-hidden className='pointer-events-none absolute inset-0 z-0' style={{ backgroundImage: 'radial-gradient(55% 50% at 88% 100%, rgba(67,36,71,0.8), transparent 70%), radial-gradient(35% 35% at 6% 0%, rgba(233,204,112,0.08), transparent 70%)' }} />
      <div aria-hidden data-deco='a' className='pointer-events-none absolute right-[5vw] top-[16vh] z-[5] aspect-square w-[24vw] rounded-full border border-butter/25' />

      <div className='relative z-20 px-6 pt-24 md:px-16 md:pt-28'>
        <div data-hero-eyebrow><p data-hero-fade className='eyebrow'>{c.eyebrow}</p></div>
        <div ref={wordRef} data-hero-word aria-hidden className='mt-3 select-none'><Wordmark /></div>
      </div>

      <div data-hero-frame className='absolute inset-0 z-10'>
        <div data-hero-frame-in className='absolute inset-0'>
          <div data-hero-mouse className='absolute inset-0'>
            <HeroFilm {...c.video} scrub />
          </div>
          <div aria-hidden className='absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-ink/45' />
          <div aria-hidden data-hero-veil className='absolute inset-0 bg-ink opacity-0' />
        </div>
      </div>

      <div aria-hidden data-deco='b' className='pointer-events-none absolute bottom-[8vh] left-[4vw] z-[25] aspect-square w-[14vw] rounded-full border border-butter/30 opacity-0' />

      <div data-hero-cue className='absolute bottom-6 left-6 z-30 md:bottom-8 md:left-16'>
        <span data-hero-fade className='flex w-fit items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-ivory/70'>
          Scroll
          <span aria-hidden className='block h-10 w-px overflow-hidden bg-ivory/25'>
            <span className='scrollhint block h-full w-full bg-butter' />
          </span>
        </span>
      </div>

      <div className='pointer-events-none absolute inset-0 z-30 px-6 md:px-16'>
        <div data-scene='a' className='absolute inset-0 flex items-end px-6 pb-[16vh] md:items-center md:px-16 md:pb-0'>
          <div data-par><Line text={s.a} className={A} accent='text-butter' /></div>
        </div>

        <div data-scene='b' className='absolute inset-0 px-6 md:px-16'>
          <div data-par className='flex h-full flex-col justify-between pb-24 pt-28 md:flex-row md:items-end md:justify-between md:gap-16 md:pb-[14vh] md:pt-0'>
            <Line text={s.b} className={B} accent='text-butter' />
            <div className='max-w-sm space-y-4 text-sm text-ivory/90 md:max-w-md md:space-y-6 md:text-lg'>
              <p data-b3>{s.p1}</p>
              <p data-b4>{s.p2}</p>
            </div>
          </div>
        </div>

        <div data-scene='c' className='absolute inset-0 flex flex-col justify-center px-6 md:px-16'>
          <div data-par>
            {s.lines.map((l) => <div key={l} data-w className={C}>{l}</div>)}
            <div data-w className='pointer-events-auto mt-8 md:mt-12'>
              <BtnLink tone='accent' href={s.cta.href}>{s.cta.label}</BtnLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
