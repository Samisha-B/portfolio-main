'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroFilm from './HeroFilm';
import { BtnLink } from './ui';
import { reduced, whenReady } from './Reveal';
import { heroContent as c } from '@/lib/homeContent';

// The cinematic scroll film. One pinned timeline:
//   - the video window opens from its block (beneath the wordmark) to the UPPER area of the screen, corners squaring off
//   - footage time follows scroll (no scale, no parallax, no pointer drift: the footage is never resized)
//   - Scene A, B and C reveal in order inside a solid ink band BELOW the video, so no text ever sits on the footage
// Reduced-motion visitors get a static layout.

const inset = (t: number, r: number, b: number, l: number, rad: number) => `inset(${t}px ${r}px ${b}px ${l}px round ${rad}px)`;
const s = c.story;

// One grid for every scene, centred inside the ink band.
const grid = 'mx-auto grid h-full w-full max-w-[1280px] grid-cols-1 content-center items-center gap-4 px-6 md:grid-cols-12 md:gap-x-8 md:px-16';
const H = 'font-display text-[clamp(1.75rem,3.7vw,3.25rem)] font-light leading-[1.1] tracking-[-0.03em] [text-wrap:balance]';
const bandH = 'h-[max(300px,46svh)] md:h-[max(240px,38svh)]';

// Real H1 text for search engines and assistants (visually hidden; the on-screen scenes carry the same message).
const H1_TEXT = s.lines.join(' ');
const H1_SENTENCE = 'Sang Froid is a creative digital studio that designs brand identities, websites and business automation for small businesses.';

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

// `breaks` lists word indexes after which a deliberate line break is inserted on larger screens.
// Each word is its own wrapper (for the reveal), with a REAL space text node between wrappers so words never run together.
function Line({ text, className, breaks = [] }: { text: string; className: string; breaks?: number[] }) {
  const words = tok(text);
  return (
    <h2 aria-label={text.replace(/\*/g, '')} className={className}>
      {words.map((t, i) => (
        <span key={i}>
          <span aria-hidden data-w className={`inline-block align-baseline ${t.it ? 'font-serif font-normal italic leading-none tracking-normal text-hot' : ''}`}>{t.w}</span>
          {breaks.includes(i) ? <br className='hidden md:inline' /> : null}
          {i < words.length - 1 ? ' ' : null}
        </span>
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
      <span data-hero-fade className='flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em] text-peach/80'>
        Scroll
        <span aria-hidden className='block h-6 w-px overflow-hidden bg-peach/25'>
          <span className='scrollhint block h-full w-full bg-hot' />
        </span>
      </span>
    </div>
  );
}

// Supporting paragraph: a hairline, a numbered micro-label, then the text. No box.
function Note({ n, children, attr }: { n: string; children: React.ReactNode; attr: 'data-b3' | 'data-b4' }) {
  const p = { [attr]: '' } as Record<string, string>;
  return (
    <div {...p} className='border-t border-peach/50 pt-3'>
      <p className='mb-2 text-[11px] font-medium uppercase tracking-[0.18em] text-peach/80'><span className='text-hot'>{n}</span></p>
      <p className='text-[14px] leading-[1.5] text-peach md:text-[15px]'>{children}</p>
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

    // ---- Entrance (after the intro loader): label, rule, wordmark, video window ----
    const letters = q('[data-hero-letter]');
    const fades = q('[data-hero-fade]');
    const rule = q('[data-hero-rule]');
    const frameIn = q('[data-hero-frame-in]');
    gsap.set(letters, { yPercent: 115 });
    gsap.set(fades, { opacity: 0, y: 18 });
    gsap.set(rule, { scaleX: 0, transformOrigin: 'left center' });
    gsap.set(frameIn, { opacity: 0 });
    const intro: gsap.core.Animation[] = [];
    const off = whenReady(() => {
      intro.push(gsap.to(fades, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12, delay: 0.35 }));
      intro.push(gsap.to(rule, { scaleX: 1, duration: 1.4, ease: 'power3.inOut', delay: 0.4 }));
      intro.push(gsap.to(letters, { yPercent: 0, duration: 1.3, ease: 'power4.out', stagger: 0.05, delay: 0.55 }));
      intro.push(gsap.to(frameIn, { opacity: 1, duration: 1.4, ease: 'power3.out', delay: 0.9 }));
    });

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
        // The window starts in the block reserved beneath the wordmark: no overlap with the letters.
        const startClip = () => {
          const sr = el.getBoundingClientRect();
          const lr = slotEl.getBoundingClientRect();
          return inset(lr.top - sr.top, sr.right - lr.right, sr.bottom - lr.bottom, lr.left - sr.left, desktop ? 28 : 20);
        };
        // Height of the solid ink band under the video (matches the bandH classes).
        const band = () => Math.max(desktop ? 240 : 300, Math.round(el.clientHeight * (desktop ? 0.38 : 0.46)));
        const endClip = () => inset(0, 0, band(), 0, 0);
        const scn = (k: string) => el.querySelector(`[data-scene="${k}"]`) as HTMLElement;
        const words = (n: HTMLElement) => n.querySelectorAll('[data-w]');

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

        // Footage follows scroll at its natural size.
        tl.to(state, { p: 1, duration: 1, onUpdate: seek }, 0);

        // The video window opens to the upper area; the ink band rises beneath it; the wordmark block lifts away.
        tl.fromTo(q('[data-hero-frame]'), { clipPath: startClip }, { clipPath: endClip, ease: 'power2.inOut', duration: 0.18 }, 0.02)
          .fromTo(q('[data-hero-band]'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.02 }, 0.12)
          .to(q('[data-hero-top]'), { yPercent: -22, opacity: 0, duration: 0.18, ease: 'power2.in' }, 0);

        // Scene A: first headline, rising in word by word.
        const a = scn('a');
        tl.fromTo(a, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, 0.14)
          .fromTo(words(a), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.07, stagger: 0.014, ease: 'power3.out' }, 0.14)
          .to(words(a), { y: -24, opacity: 0, duration: 0.05, stagger: 0.006, ease: 'power2.in' }, 0.27)
          .to(a, { autoAlpha: 0, duration: 0.01 }, 0.33);

        // Scene B: headline from the side, then paragraph 01, then paragraph 02.
        const b = scn('b');
        const b3 = q('[data-b3]');
        const b4 = q('[data-b4]');
        tl.fromTo(b, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, 0.35)
          .fromTo(words(b), { x: -70, opacity: 0 }, { x: 0, opacity: 1, duration: 0.07, stagger: 0.014, ease: 'power3.out' }, 0.35)
          .fromTo(b3, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.07, ease: 'power3.out' }, 0.41)
          .fromTo(b4, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.07, ease: 'power3.out' }, 0.48)
          .to([...words(b), ...b3, ...b4], { opacity: 0, y: -20, duration: 0.05, stagger: 0.004, ease: 'power2.in' }, 0.6)
          .to(b, { autoAlpha: 0, duration: 0.01 }, 0.66);

        // Scene C: three lines from alternating sides, then the CTA. It holds as the pin releases.
        const cc = scn('c');
        const cw = q('[data-cw]');
        tl.fromTo(cc, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, 0.68)
          .fromTo(cw[0], { x: -90, opacity: 0 }, { x: 0, opacity: 1, duration: 0.07, ease: 'power3.out' }, 0.68)
          .fromTo(cw[1], { x: 90, opacity: 0 }, { x: 0, opacity: 1, duration: 0.07, ease: 'power3.out' }, 0.73)
          .fromTo(cw[2], { x: -90, opacity: 0 }, { x: 0, opacity: 1, duration: 0.07, ease: 'power3.out' }, 0.78)
          .fromTo(cw[3], { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.07, ease: 'power3.out' }, 0.84)
          .to({}, { duration: 0 }, 1);
      });
    } catch (err) {
      console.warn('Hero scroll timeline failed; using static layout.', err);
      setCin(false);
    }

    return () => {
      off();
      intro.forEach((t) => t.kill());
      mm.revert();
      gsap.set([...letters, ...fades, ...rule, ...frameIn], { clearProps: 'all' });
    };
  }, [cin]);

  if (!cin) {
    return (
      <>
        <section id='top' ref={root} data-theme='dark' aria-label='Introduction' className='relative bg-ink px-6 pb-10 pt-24 text-peach md:px-16 md:pt-28'>
          <h1 className='sr-only'>{H1_TEXT}</h1>
          <p className='sr-only'>{H1_SENTENCE}</p>
          <LabelRow />
          <div className='mt-3 h-px w-full bg-peach/20' />
          <div aria-hidden className='mt-5 select-none md:mt-6'><Wordmark /></div>
          <div className='relative mt-5 h-[56vh] min-h-[320px] overflow-hidden rounded-[20px] md:rounded-[28px]'>
            <HeroFilm {...c.video} />
          </div>
        </section>
        <section data-theme='dark' className='bg-ink px-6 pb-20 text-peach md:px-16 md:pb-28'>
          <div className='mx-auto grid max-w-[1280px] gap-8 md:grid-cols-12 md:gap-x-8'>
            <div className='space-y-8 md:col-span-7'>
              <Line text={s.a} className={H} />
              <Line text={s.b} className={H} breaks={[1, 3]} />
            </div>
            <div className='space-y-5 md:col-span-4 md:col-start-9'>
              <Note n='01' attr='data-b3'>{s.p1}</Note>
              <Note n='02' attr='data-b4'>{s.p2}</Note>
            </div>
          </div>
          <div className='mx-auto mt-12 max-w-[1280px]'>
            <div className={H}>{s.lines.map((l) => <p key={l}>{l}</p>)}</div>
            <div className='mt-8'><BtnLink tone='accent' href={s.cta.href}>{s.cta.label}</BtnLink></div>
          </div>
        </section>
      </>
    );
  }

  return (
    <section id='top' ref={root} data-theme='dark' aria-label='Introduction' className='relative flex h-[100svh] min-h-[600px] flex-col overflow-hidden bg-ink text-peach'>
      <h1 className='sr-only'>{H1_TEXT}</h1>
      <p className='sr-only'>{H1_SENTENCE}</p>

      <div data-hero-top className='relative z-0 px-6 pt-24 md:px-16 md:pt-28'>
        <LabelRow />
        <div data-hero-rule className='mt-3 h-px w-full bg-peach/20' />
        <div aria-hidden className='mt-5 select-none md:mt-6'><Wordmark /></div>
      </div>

      <div ref={slot} aria-hidden className='mx-6 mb-5 mt-5 min-h-[160px] flex-1 md:mx-16 md:mb-7 md:mt-6' />

      <div data-hero-frame className='absolute inset-0 z-10'>
        <div data-hero-frame-in className='absolute inset-0'>
          <HeroFilm {...c.video} scrub />
        </div>
      </div>

      {/* Solid ink band under the video: all scene text lives here, never on the footage. */}
      <div data-hero-band aria-hidden className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-ink ${bandH}`} style={{ opacity: 0, visibility: 'hidden' }} />

      <div className={`pointer-events-none absolute inset-x-0 bottom-0 z-30 ${bandH}`}>
        <div data-scene='a' className='absolute inset-0'>
          <div className={grid}>
            <div className='md:col-span-8'><Line text={s.a} className={H} /></div>
          </div>
        </div>

        <div data-scene='b' className='absolute inset-0'>
          <div className={grid}>
            <div className='md:col-span-5'><Line text={s.b} className={H} breaks={[1, 3]} /></div>
            <div className='md:col-span-3 md:col-start-7'><Note n='01' attr='data-b3'>{s.p1}</Note></div>
            <div className='md:col-span-3'><Note n='02' attr='data-b4'>{s.p2}</Note></div>
          </div>
        </div>

        <div data-scene='c' className='absolute inset-0'>
          <div className={grid}>
            <div className='md:col-span-8'>
              {s.lines.map((l) => <p key={l} data-cw className={`${H} !text-[clamp(1.5rem,3vw,2.75rem)]`}>{l}</p>)}
              <div data-cw className='pointer-events-auto mt-4 md:mt-5'>
                <BtnLink tone='accent' href={s.cta.href}>{s.cta.label}</BtnLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
