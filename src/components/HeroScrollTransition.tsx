'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroFilm from './HeroFilm';
import { BtnLink } from './ui';
import { reduced, whenReady } from './Reveal';
import { heroContent as c } from '@/lib/homeContent';

// Homepage hero.
// Opening screen: centred "SangFroid" under the navbar, a small spaced tagline, a rounded video frame below them, a "Scroll" cue at the bottom.
// On scroll (one pinned, scrubbed timeline): the frame opens to the full viewport (100vw x 100svh, corners to 0) while the wordmark fades up and away,
// the footage follows scroll, and four text scenes appear ONE AT A TIME over the clean video, each fully gone before the next.
// The video is never tinted, blurred, zoomed or covered: only object-fit: cover, clipped by a clip-path that grows to nothing.
// The navbar hides while the video is full screen (html[data-hero-full] + a rule in globals.css) and returns afterwards.
// Reduced motion: a still frame, then the same text without movement.
// Fonts: the wordmark carries data-primary (Fraunces); each scene headline is an H2 (Fraunces); the tagline and button are DM Sans.

const s = c.story;
const CREAM = '#FAF0E0';
const inset = (t: number, r: number, b: number, l: number, rad: number) => `inset(${t}px ${r}px ${b}px ${l}px round ${rad}px)`;

const H = 'font-display leading-[1.1] [text-wrap:balance]';
const H4 = 'font-display leading-[1.1] [text-wrap:balance]';
// Scene position: lower left, wide margins, clear of the centre where faces and screens usually sit.
const pos = 'absolute bottom-[clamp(56px,13svh,150px)] left-[clamp(24px,7vw,140px)] max-w-[82vw] md:max-w-[46vw]';

// Real H1 for search engines and assistants (visually hidden; the on-screen scenes carry the same message).
const H1_TEXT = s.lines.join(' ').replace(/\*/g, '');
const H1_SENTENCE = 'Sang Froid is a creative digital studio that designs brand identities, websites and business automation for small businesses.';

function tok(text: string) {
  let it = false;
  return text.split(' ').map((raw) => {
    let w = raw;
    if (w.startsWith('*')) { it = true; w = w.slice(1); }
    const end = w.endsWith('*');
    if (end) w = w.slice(0, -1);
    const t = { w, it };
    if (end) it = false;
    return t;
  });
}

// Every word sits in its own mask (for the rise), with generous padding so the heavy italic letters are never clipped,
// and a REAL space between words. Accent words only turn pink.
function Phrase({ text }: { text: string }) {
  const words = tok(text);
  return (
    <>
      {words.map((t, i) => (
        <span key={i}>
          <span aria-hidden className='inline-block align-baseline' style={{ overflow: 'hidden', padding: '0.14em 0.3em 0.3em 0.14em', margin: '-0.14em -0.3em -0.3em -0.14em' }}>
            <span data-w className={`inline-block ${t.it ? 'text-hot' : ''}`}>{t.w}</span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </>
  );
}

function Opening() {
  return (
    <div className='text-center'>
      <p data-hero-fade data-primary className='font-display text-[clamp(2.75rem,8vw,9rem)] leading-[1.05]' style={{ color: CREAM }}>{c.wordmark}</p>
      <p data-hero-fade className='mt-3 text-[clamp(12px,0.95vw,14px)] tracking-[0.38em]' style={{ color: 'rgb(250 240 224 / 0.82)' }}>{c.tagline}</p>
    </div>
  );
}

export default function HeroScrollTransition() {
  const root = useRef<HTMLElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const [cin, setCin] = useState(false);

  useEffect(() => { setCin(!reduced()); }, []);

  useEffect(() => {
    if (!cin) return;
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;
    const slotEl = slot.current;
    if (!el || !slotEl) return;
    const q = gsap.utils.selector(el);
    const html = document.documentElement;

    // Entrance after the intro loader: wordmark, tagline, cue, then the video frame.
    const fades = q('[data-hero-fade]');
    const frameIn = q('[data-hero-frame-in]');
    gsap.set(fades, { opacity: 0, y: 18 });
    gsap.set(frameIn, { opacity: 0 });
    const intro: gsap.core.Animation[] = [];
    const off = whenReady(() => {
      intro.push(gsap.to(fades, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.14, delay: 0.3 }));
      intro.push(gsap.to(frameIn, { opacity: 1, duration: 1.4, ease: 'power3.out', delay: 0.8 }));
    });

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
        // The frame starts exactly where the slot is (below the wordmark and tagline, never touching them).
        const startClip = () => {
          const sr = el.getBoundingClientRect();
          const lr = slotEl.getBoundingClientRect();
          return inset(lr.top - sr.top, sr.right - lr.right, sr.bottom - lr.bottom, lr.left - sr.left, desktop ? 28 : 20);
        };
        const endClip = inset(0, 0, 0, 0, 0);
        const scn = (k: string) => el.querySelector(`[data-scene="${k}"]`) as HTMLElement;
        const words = (n: HTMLElement) => Array.from(n.querySelectorAll('[data-w]'));

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: desktop ? '+=420%' : '+=340%',
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            // The navbar steps away while the video is full screen, and comes back afterwards.
            onUpdate: (self) => {
              if (self.progress >= 0.1 && self.progress < 1) html.setAttribute('data-hero-full', '1');
              else html.removeAttribute('data-hero-full');
            },
          },
        });

        // Footage follows scroll at its natural size.
        tl.to(state, { p: 1, duration: 1, onUpdate: seek }, 0);

        // The frame expands to the full viewport; the wordmark block fades up and away; the cue goes.
        tl.fromTo(q('[data-hero-frame]'), { clipPath: startClip }, { clipPath: endClip, ease: 'power2.inOut', duration: 0.14 }, 0)
          .to(q('[data-hero-top]'), { yPercent: -35, opacity: 0, duration: 0.1, ease: 'power2.in' }, 0)
          .to(q('[data-hero-cue]'), { opacity: 0, duration: 0.03 }, 0);

        // Four scenes, one at a time. Each rises out of its mask while a slight blur clears, holds, then fades upward and is fully gone before the next.
        const plan = [
          { k: 'a', in: 0.15, out: 0.27 },
          { k: 'b', in: 0.31, out: 0.45 },
          { k: 'c', in: 0.49, out: 0.63 },
          { k: 'd', in: 0.67, out: 0 },
        ];
        plan.forEach(({ k, in: t0, out }) => {
          const node = scn(k);
          const ws = words(node);
          tl.fromTo(node, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, t0)
            .fromTo(ws, { yPercent: 115, opacity: 0, filter: 'blur(8px)' }, { yPercent: 0, opacity: 1, filter: 'blur(0px)', duration: 0.05, stagger: 0.006, ease: 'power3.out' }, t0);
          if (k === 'd') tl.fromTo(q('[data-cta]'), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.05, ease: 'power3.out' }, t0 + 0.08);
          if (out) {
            tl.to(ws, { y: -26, opacity: 0, filter: 'blur(4px)', duration: 0.035, stagger: 0.003, ease: 'power2.in' }, out)
              .to(node, { autoAlpha: 0, duration: 0.01 }, out + 0.05);
          }
        });
        tl.to({}, { duration: 0 }, 1);
      });
    } catch (err) {
      console.warn('Hero scroll timeline failed; using static layout.', err);
      setCin(false);
    }

    return () => {
      off();
      intro.forEach((t) => t.kill());
      mm.revert();
      html.removeAttribute('data-hero-full');
      gsap.set([...fades, ...frameIn], { clearProps: 'all' });
    };
  }, [cin]);

  // Reduced motion (or fallback): a still frame, then the same four statements over a still frame, with no movement.
  if (!cin) {
    return (
      <>
        <section id='top' ref={root} data-theme='dark' aria-label='Introduction' className='relative flex min-h-[100svh] flex-col bg-ink px-6 pb-10 pt-[136px]'>
          <h1 className='sr-only'>{H1_TEXT}</h1>
          <p className='sr-only'>{H1_SENTENCE}</p>
          <Opening />
          <div className='relative mx-auto mt-6 min-h-[220px] w-[min(86vw,1040px)] flex-1 overflow-hidden rounded-[28px]'>
            <HeroFilm {...c.video} />
          </div>
        </section>
        <section data-theme='dark' className='relative min-h-[100svh] overflow-hidden bg-ink'>
          <div className='absolute inset-0'><HeroFilm {...c.video} /></div>
          <div className='relative z-10 flex min-h-[100svh] flex-col justify-end gap-8 px-[clamp(24px,7vw,140px)] pb-[clamp(56px,13svh,150px)]' style={{ color: CREAM, filter: 'drop-shadow(0 2px 14px rgba(0,0,0,0.45))' }}>
            <h2 className={`${H} max-w-[46ch]`}>{s.a.replace(/\*/g, '')}</h2>
            <h2 className={`${H} max-w-[46ch]`}>{s.b.replace(/\*/g, '')}</h2>
            <h2 className={`${H} max-w-[46ch]`}>{s.c.replace(/\*/g, '')}</h2>
            <div>
              <h2 className={H4}>{s.lines.map((l) => <span key={l} className='block'>{l.replace(/\*/g, '')}</span>)}</h2>
              <div className='mt-6'><BtnLink tone='accent' href={s.cta.href}>{s.cta.label}</BtnLink></div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <section id='top' ref={root} data-theme='dark' aria-label='Introduction' className='relative flex h-[100svh] min-h-[560px] flex-col overflow-hidden bg-ink'>
      <h1 className='sr-only'>{H1_TEXT}</h1>
      <p className='sr-only'>{H1_SENTENCE}</p>

      {/* Opening: centred wordmark and tagline, below the navbar (strip 40 + gap 12 + card 60 + air 24 = 136px) */}
      <div data-hero-top aria-hidden className='relative z-0 select-none px-6 pt-[136px]'>
        <Opening />
      </div>

      {/* The slot reserves the frame's resting place, so the frame never touches the text above or the cue below. */}
      <div ref={slot} aria-hidden className='mx-auto mb-[clamp(56px,9svh,88px)] mt-5 min-h-[140px] w-[min(86vw,1040px)] flex-1' />

      {/* The video. Nothing is ever drawn over it. */}
      <div data-hero-frame className='absolute inset-0 z-10'>
        <div data-hero-frame-in className='absolute inset-0'>
          <HeroFilm {...c.video} scrub />
        </div>
      </div>

      <div data-hero-cue aria-hidden className='pointer-events-none absolute inset-x-0 bottom-5 z-20 flex flex-col items-center gap-2'>
        <span data-hero-fade className='text-[12px] font-medium uppercase' style={{ color: 'rgb(250 240 224 / 0.8)' }}>Scroll</span>
        <span data-hero-fade aria-hidden className='block h-6 w-px overflow-hidden' style={{ background: 'rgb(250 240 224 / 0.25)' }}>
          <span className='scrollhint block h-full w-full bg-hot' />
        </span>
      </div>

      {/* Text over the clean video: no boxes, panels or lines; a soft shadow only (applied to the text pixels, so the masks never cut it). */}
      <div className='pointer-events-none absolute inset-0 z-30' style={{ color: CREAM, filter: 'drop-shadow(0 2px 14px rgba(0,0,0,0.45))' }}>
        <div data-scene='a' className={pos}><h2 aria-label={s.a.replace(/\*/g, '')} className={H}><Phrase text={s.a} /></h2></div>
        <div data-scene='b' className={pos}><h2 aria-label={s.b.replace(/\*/g, '')} className={H}><Phrase text={s.b} /></h2></div>
        <div data-scene='c' className={pos}><h2 aria-label={s.c.replace(/\*/g, '')} className={H}><Phrase text={s.c} /></h2></div>
        <div data-scene='d' className={pos}>
          <h2 aria-label={s.lines.join(' ').replace(/\*/g, '')} className={H4}>
            {s.lines.map((l) => <span key={l} className='block'><Phrase text={l} /></span>)}
          </h2>
          <div data-cta className='pointer-events-auto mt-6'>
            <BtnLink tone='accent' href={s.cta.href}>{s.cta.label}</BtnLink>
          </div>
        </div>
      </div>
    </section>
  );
}
