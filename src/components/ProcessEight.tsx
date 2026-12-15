'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { processClosing, processIntro, processStages } from '@/lib/processContent';
import { reduced } from './Reveal';
import { Scene } from './process/ProcessVisuals';

// Our Process as a corkboard of Polaroids joined by red thread, revealed in three groups:
//   2 cards  ->  quick shift  ->  3 cards  ->  quick shift  ->  3 cards
// Large screens: the board pins; scrolling holds each group still, then a short scrubbed shift moves it away
// and brings the next one in (cards settle with a small spring). The last group holds long enough to read
// and use the button, then the page continues. Smaller screens and reduced motion: a plain vertical column
// with the same pins and thread. All text is ordinary HTML in reading order.

// Real photographs, if any, by card index (0 to 7), for example '/images/process/discovery.jpg'.
const PHOTOS: string[] = [];

const GROUPS = [[0, 1], [2, 3, 4], [5, 6, 7]];
const COUNTER = ['01 – 02', '03 – 05', '06 – 08'];
const TILT = [-2.2, 1.9, -1.8, 1.2, 2.4, 1.6, -2.3, 1.0];
const DROP = [-8, 26, 0, 34, -16, 22, -12, 30];
const PIN_Y = 12;
// Scroll length of each phase, in viewport heights.
const PHASE = { hold1: 0.9, shift1: 0.5, hold2: 0.9, shift2: 0.5, hold3: 1.1 };

type Card = {
  n: string;
  eyebrow: string;
  title: string;
  lines?: string[];
  items?: string[];
  groups?: { label: string; text: string }[];
  deliverable?: string;
};

const cards: Card[] = [
  { n: processIntro.n, eyebrow: processIntro.eyebrow, title: processIntro.heading, lines: processIntro.lines },
  ...processStages.map((s) => ({ n: s.n, eyebrow: `${s.n} / 08 — ${s.label}`, title: s.title, items: s.items, groups: s.groups, deliverable: s.deliverable })),
];

// Honey-caramel cork: a warm golden base, soft mottling, and fine light and caramel flecks (no black).
const speck = (seed: number, freq: number, matrix: string) =>
  `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='360' height='360'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${freq}' numOctaves='3' seed='${seed}'/><feColorMatrix values='${matrix}'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;

const CORK: React.CSSProperties = {
  backgroundColor: '#DDA660',
  backgroundImage: [
    speck(3, 0.8, '0 0 0 0 1  0 0 0 0 0.92  0 0 0 0 0.7  0 2.2 0 0 -1.15'),
    speck(11, 0.6, '0 0 0 0 0.64  0 0 0 0 0.41  0 0 0 0 0.17  2.4 0 0 0 -1.35'),
    'radial-gradient(closest-side at 30% 40%, rgba(255,218,150,0.32), transparent)',
    'radial-gradient(closest-side at 70% 65%, rgba(180,112,44,0.16), transparent)',
  ].join(','),
  backgroundSize: '360px 360px, 360px 360px, 620px 540px, 760px 640px',
};

// Fixed over the moving cork: window light from the upper left, an ambient glow behind the cards, a warm vignette.
const LIGHT: React.CSSProperties = {
  backgroundImage: [
    'linear-gradient(115deg, rgba(255,246,214,0.38) 0%, rgba(255,246,214,0.1) 38%, transparent 62%)',
    'radial-gradient(60% 55% at 50% 45%, rgba(255,236,190,0.28), transparent 70%)',
    'radial-gradient(ellipse at 50% 45%, transparent 58%, rgba(70,34,12,0.4) 100%)',
  ].join(','),
};

type Pt = { x: number; y: number };
type Thread = { d: string; w: number; h: number; pts: Pt[] };

function build(pts: Pt[], row: boolean, w: number, h: number, start: Pt, end: Pt): Thread {
  const all = [start, ...pts, end];
  let d = `M${start.x} ${start.y}`;
  for (let i = 1; i < all.length; i++) {
    const a = all[i - 1];
    const b = all[i];
    const sag = Math.min(34, Math.hypot(b.x - a.x, b.y - a.y) * 0.07);
    const cx = (a.x + b.x) / 2 + (row ? 0 : i % 2 ? sag : -sag);
    const cy = (a.y + b.y) / 2 + (row ? sag : 0);
    d += ` Q${cx} ${cy} ${b.x} ${b.y}`;
  }
  return { d, w, h, pts };
}

function ThreadSvg({ t, uid }: { t: Thread; uid: string }) {
  return (
    <svg aria-hidden width={t.w} height={t.h} className='pointer-events-none absolute left-0 top-0 z-20 overflow-visible'>
      <defs>
        <radialGradient id={`${uid}p`} cx='35%' cy='30%' r='70%'>
          <stop offset='0' stopColor='#FFFFFF' />
          <stop offset='0.45' stopColor='#DAD4DE' />
          <stop offset='1' stopColor='#7E7588' />
        </radialGradient>
        <filter id={`${uid}b`} x='-5%' y='-50%' width='110%' height='200%'><feGaussianBlur stdDeviation='2' /></filter>
      </defs>
      <path d={t.d} transform='translate(2 6)' stroke='rgba(70,30,10,0.45)' strokeWidth='4' fill='none' strokeLinecap='round' filter={`url(#${uid}b)`} />
      <path d={t.d} stroke='#8E1520' strokeWidth='2.6' fill='none' strokeLinecap='round' />
      <path d={t.d} stroke='#B02632' strokeWidth='2.6' fill='none' strokeLinecap='round' strokeDasharray='1.6 3.2' />
      <path d={t.d} stroke='rgba(255,205,195,0.28)' strokeWidth='0.8' fill='none' strokeLinecap='round' strokeDasharray='2.2 3.8' strokeDashoffset='1.5' />
      {t.pts.map((p, i) => (
        <g key={i}>
          <ellipse cx={p.x + 2} cy={p.y + 5} rx='7' ry='3.5' fill='rgba(70,30,10,0.4)' />
          <circle cx={p.x} cy={p.y} r='7.5' fill={`url(#${uid}p)`} stroke='#6E6578' strokeWidth='0.8' />
          <circle cx={p.x - 2.2} cy={p.y - 2.4} r='1.8' fill='#FFFFFF' opacity='0.85' />
        </g>
      ))}
    </svg>
  );
}

export default function ProcessEight() {
  const pinRef = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const cork = useRef<HTMLDivElement>(null);
  const cnt = useRef<HTMLParagraphElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [cin, setCin] = useState(false);
  const [desk, setDesk] = useState(false);
  const [threads, setThreads] = useState<Thread[]>([]);

  useEffect(() => {
    setCin(!reduced());
  }, []);

  useEffect(() => {
    if (!cin) {
      setDesk(false);
      return;
    }
    const mq = window.matchMedia('(min-width: 1024px)');
    const on = () => setDesk(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [cin]);

  // The thread is drawn from the real pin positions, so it stays attached at every size.
  const measure = useCallback(() => {
    const root = track.current;
    if (!root) return;
    let next: Thread[] = [];
    if (desk) {
      next = Array.from(root.querySelectorAll<HTMLElement>('[data-group]')).map((g) => {
        const row = g.querySelector<HTMLElement>('[data-row]');
        const items = Array.from(g.querySelectorAll<HTMLElement>('[data-card]'));
        const pts: Pt[] = items.map((li) => ({ x: (row?.offsetLeft ?? 0) + li.offsetLeft + li.offsetWidth / 2, y: (row?.offsetTop ?? 0) + li.offsetTop + PIN_Y }));
        const w = g.clientWidth;
        const h = g.clientHeight;
        const base = h * 0.24;
        // Every group's thread runs past both edges at the same height, so it looks continuous as groups change.
        return build(pts, true, w, h, { x: -120, y: base }, { x: w + 120, y: base });
      });
    } else {
      const items = Array.from(root.querySelectorAll<HTMLElement>('[data-card]'));
      if (items.length) {
        const pts: Pt[] = items.map((li) => ({ x: li.offsetLeft + li.offsetWidth / 2, y: li.offsetTop + PIN_Y }));
        const h = root.scrollHeight;
        next = [build(pts, false, root.clientWidth, h, { x: pts[0].x, y: 0 }, { x: pts[pts.length - 1].x, y: h })];
      }
    }
    setThreads((prev) => (prev.length === next.length && prev.every((t, i) => t.d === next[i].d && t.w === next[i].w && t.h === next[i].h) ? prev : next));
  }, [desk]);

  useEffect(() => {
    const root = track.current;
    if (!root) return;
    measure();
    const ro = new ResizeObserver(() => measure());
    ro.observe(root);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => ro.disconnect();
  }, [measure, cin, desk]);

  useEffect(() => {
    if (!desk) return;
    gsap.registerPlugin(ScrollTrigger);
    const pin = pinRef.current;
    const board = cork.current;
    if (!pin || !board) return;
    const [g0, g1, g2] = Array.from(pin.querySelectorAll<HTMLElement>('[data-group]'));
    if (!g0 || !g1 || !g2) return;

    const ctx = gsap.context(() => {
      const W = () => pin.clientWidth;
      const SHIFT = () => W() + 120;
      const { hold1, shift1, hold2, shift2, hold3 } = PHASE;
      const at2 = hold1 + shift1 + hold2;
      const total = at2 + shift2 + hold3;

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * total)}`,
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: () => { board.style.width = `${Math.round(W() * 1.55)}px`; },
          onUpdate: (self) => {
            const t = self.progress * total;
            const g = t < hold1 + shift1 / 2 ? 0 : t < at2 + shift2 / 2 ? 1 : 2;
            if (cnt.current) cnt.current.textContent = `${COUNTER[g]} / 08`;
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });

      // Groups two and three wait off to the right.
      tl.set(g1, { x: () => SHIFT(), autoAlpha: 0, scale: 0.94 }, 0).set(g2, { x: () => SHIFT(), autoAlpha: 0, scale: 0.94 }, 0);

      // One quick shift: the whole group travels together and the next arrives with its cards settling in turn.
      const shift = (out: HTMLElement, inn: HTMLElement, start: number, dur: number) => {
        const opts = { immediateRender: false };
        tl.fromTo(out, { x: 0, scale: 1 }, { x: () => -SHIFT(), scale: 0.94, duration: dur, ease: 'power3.inOut', ...opts }, start)
          .fromTo(out, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.001, ...opts }, start + dur)
          .fromTo(inn, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.001, ...opts }, start)
          .fromTo(inn, { x: () => SHIFT(), scale: 0.94 }, { x: 0, scale: 1, duration: dur, ease: 'power3.inOut', ...opts }, start);
        Array.from(inn.querySelectorAll<HTMLElement>('[data-card]')).forEach((card, k) => {
          const r = Number(card.dataset.r) || 0;
          tl.fromTo(card, { x: 60 + k * 36, rotation: r + 7, scale: 0.95, transformOrigin: `50% ${PIN_Y}px` }, { x: 0, rotation: r, scale: 1, duration: dur * 0.85, ease: 'back.out(1.5)', ...opts }, start + dur * 0.3 + k * 0.05);
        });
      };
      shift(g0, g1, hold1, shift1);
      shift(g1, g2, at2, shift2);

      // The cork travels slower than the cards, which gives the wall depth.
      tl.to(board, { x: () => -W() * 0.22, ease: 'power3.inOut', duration: shift1 }, hold1)
        .to(board, { x: () => -W() * 0.44, ease: 'power3.inOut', duration: shift2 }, at2)
        .to({}, { duration: 0.0001 }, total - 0.0001);
    }, pin);

    // Other pinned sections need their positions recalculated once this one has added its spacing.
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
      board.style.width = '';
    };
  }, [desk]);

  const last = cards.length - 1;

  return (
    <section id='process' data-theme='dark' aria-labelledby='process-heading' className='relative bg-ink text-peach'>
      <div ref={pinRef} className={`relative overflow-clip ${desk ? 'h-[100svh]' : ''}`}>
        <div ref={cork} aria-hidden className='absolute left-0 top-0 h-full w-full will-change-transform' style={CORK} />
        <div aria-hidden className='pointer-events-none absolute inset-0 z-[5]' style={LIGHT} />

        {desk && (
          <div aria-hidden className='pointer-events-none absolute bottom-6 left-16 z-30 bg-ink/70 px-4 py-3'>
            <p ref={cnt} className='text-[11px] tracking-[0.3em] text-peach'>{COUNTER[0]} / 08</p>
            <div className='mt-2 h-px w-36 bg-peach/25'><div ref={bar} className='h-px origin-left bg-hot' style={{ transform: 'scaleX(0)' }} /></div>
          </div>
        )}

        <div ref={track} className={`relative isolate ${desk ? 'h-full w-full' : 'flex flex-col items-center gap-16 px-6 py-16 md:py-24'}`}>
          {!desk && threads[0] && <ThreadSvg t={threads[0]} uid='pm' />}

          {GROUPS.map((idxs, g) => (
            <div key={g} data-group className={desk ? 'absolute inset-0 flex items-center justify-center pb-6 pt-24 will-change-transform' : 'contents'}>
              {desk && threads[g] && <ThreadSvg t={threads[g]} uid={`pg${g}`} />}
              <ol data-row className={desk ? `relative flex items-center px-[3vw] ${g === 0 ? 'gap-[clamp(32px,5vw,88px)]' : 'gap-[clamp(20px,3vw,56px)]'}` : 'contents'}>
                {idxs.map((i) => {
                  const c = cards[i];
                  const photo = PHOTOS[i];
                  const Title = i === 0 ? 'h2' : 'h3';
                  return (
                    <li
                      key={c.n}
                      data-card
                      data-r={TILT[i]}
                      data-theme='light'
                      style={{ '--r': `${TILT[i]}deg`, '--drop': `${DROP[i]}px`, transform: 'rotate(var(--r))' } as React.CSSProperties}
                      className={`relative z-10 shrink-0 [transform-origin:50%_12px] ${desk ? `${g === 0 ? 'w-[clamp(340px,33vw,500px)]' : 'w-[clamp(270px,27vw,410px)]'} [margin-top:var(--drop)]` : 'w-full max-w-[440px]'}`}
                    >
                      <span aria-hidden className='absolute -inset-1 translate-y-3 bg-[#46200a]/45 blur-xl' />
                      <div className='paper relative bg-[#FAF1E3] p-3.5 pb-5 text-ink shadow-[0_22px_34px_-14px_rgba(70,30,10,0.55),0_3px_7px_rgba(70,30,10,0.3)] md:p-4 md:pb-6'>
                        <div className={`relative aspect-[320/170] overflow-hidden bg-ink ${desk ? '[@media(max-height:760px)]:aspect-[320/120]' : ''}`}>
                          {photo ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={photo} alt='' loading='lazy' className='h-full w-full object-cover' />
                          ) : (
                            <Scene index={i} />
                          )}
                        </div>

                        <div className='mt-4'>
                          <p className='text-[10.5px] uppercase tracking-[0.2em] text-royal'>{c.eyebrow}</p>
                          <div className='mt-1.5 flex items-end gap-3'>
                            <span aria-hidden className='font-serif text-[52px] italic leading-[0.85] text-hot'>{c.n}</span>
                            <Title id={i === 0 ? 'process-heading' : undefined} className='font-display text-[17px] font-light uppercase leading-tight tracking-tight text-ink md:text-[1.1rem]'>{c.title}</Title>
                          </div>

                          {c.lines && (
                            <div className='mt-3 font-serif text-lg italic text-royal'>
                              {c.lines.map((l) => <p key={l}>{l}</p>)}
                            </div>
                          )}

                          {c.items && (
                            <ul className='mt-3'>
                              {c.items.map((it) => (
                                <li key={it} className='flex gap-2.5 border-b border-ink/10 py-[5px] text-[13.5px] leading-snug text-ink/85'>
                                  <span aria-hidden className='mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-hot' />
                                  {it}
                                </li>
                              ))}
                            </ul>
                          )}

                          {c.groups && (
                            <dl className='mt-3'>
                              {c.groups.map((gr) => (
                                <div key={gr.label} className='border-b border-ink/10 py-[5px]'>
                                  <dt className='text-[10px] uppercase tracking-[0.2em] text-royal'>{gr.label}</dt>
                                  <dd className='mt-0.5 text-[13.5px] leading-snug text-ink/85'>{gr.text}</dd>
                                </div>
                              ))}
                            </dl>
                          )}

                          {c.deliverable && (
                            <p className='mt-3 text-[10.5px] uppercase tracking-[0.18em]'>
                              <span className='text-ink/60'>Deliverable:</span> <span className='font-medium text-ink'>{c.deliverable}</span>
                            </p>
                          )}

                          {i === last && (
                            <div className='mt-4 border-t border-ink/15 pt-3'>
                              <p className='font-display text-[1.15rem] font-light uppercase leading-tight tracking-tight text-ink'>{processClosing.heading}</p>
                              <p className='mt-1.5 text-[13.5px] text-ink/80'>{processClosing.text}</p>
                              <Link href={processClosing.cta.href} className='btn btn-accent mt-3'>
                                {processClosing.cta.label}
                                <span aria-hidden className='arr'>→</span>
                              </Link>
                            </div>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
