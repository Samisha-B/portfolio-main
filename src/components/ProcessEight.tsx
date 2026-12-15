'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { processClosing, processIntro, processStages } from '@/lib/processContent';
import { reduced } from './Reveal';
import { Scene } from './process/ProcessVisuals';

// Our Process as a corkboard of Polaroids joined by red thread.
// Desktop and tablet: the board pins, and vertical scrolling moves the cards sideways (scrubbed, no autoplay,
// native scrolling untouched, released after the last card). Mobile and reduced motion: a plain vertical
// column with the same pins and thread. All text is ordinary HTML in reading order.

// Real photographs, if any, by card index (0 to 7), for example '/images/process/discovery.jpg'.
// Empty entries keep the illustrated scene.
const PHOTOS: string[] = [];

const TILT = [-2.4, 1.8, -1.3, 2.5, -2, 1.4, -2.7, 1.9];
const DROP = [0, 34, -18, 26, -8, 38, -22, 10];
const PIN_Y = 12;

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

const CORK: React.CSSProperties = {
  backgroundColor: '#B08A60',
  backgroundImage: [
    `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='c'><feTurbulence type='fractalNoise' baseFrequency='.55' numOctaves='4' seed='7'/><feColorMatrix values='0 0 0 0 .35  0 0 0 0 .22  0 0 0 0 .1  0 0 0 1.1 -.25'/></filter><rect width='100%' height='100%' filter='url(%23c)'/></svg>")`,
    'radial-gradient(circle at 18% 28%, rgba(96,64,36,.45) 0 2px, transparent 3px)',
    'radial-gradient(circle at 62% 71%, rgba(214,178,134,.5) 0 2.5px, transparent 3.5px)',
    'radial-gradient(circle at 83% 22%, rgba(80,52,30,.4) 0 1.5px, transparent 2.5px)',
  ].join(','),
  backgroundSize: '300px 300px, 47px 53px, 61px 43px, 37px 41px',
};

type Pt = { x: number; y: number };
type Thread = { d: string; w: number; h: number; pts: Pt[] };

export default function ProcessEight() {
  const pinRef = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const cork = useRef<HTMLDivElement>(null);
  const cnt = useRef<HTMLParagraphElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [cin, setCin] = useState(false);
  const [thread, setThread] = useState<Thread | null>(null);

  useEffect(() => {
    setCin(!reduced());
  }, []);

  // The thread is drawn from the real pin positions, so it stays attached at every size.
  const measure = useCallback(() => {
    const tr = track.current;
    if (!tr) return;
    const els = Array.from(tr.querySelectorAll<HTMLElement>('[data-card]'));
    if (!els.length) return;
    const row = getComputedStyle(tr).flexDirection.startsWith('row');
    const pts: Pt[] = els.map((el) => ({ x: el.offsetLeft + el.offsetWidth / 2, y: el.offsetTop + PIN_Y }));
    const w = tr.scrollWidth;
    const h = tr.scrollHeight;
    const first = pts[0];
    const last = pts[pts.length - 1];
    const all: Pt[] = [row ? { x: 0, y: first.y + 10 } : { x: first.x, y: 0 }, ...pts, row ? { x: w, y: last.y + 10 } : { x: last.x, y: h }];
    let d = `M${all[0].x} ${all[0].y}`;
    for (let i = 1; i < all.length; i++) {
      const a = all[i - 1];
      const b = all[i];
      const sag = Math.min(36, Math.hypot(b.x - a.x, b.y - a.y) * 0.07);
      const cx = (a.x + b.x) / 2 + (row ? 0 : i % 2 ? sag : -sag);
      const cy = (a.y + b.y) / 2 + (row ? sag : 0);
      d += ` Q${cx} ${cy} ${b.x} ${b.y}`;
    }
    setThread((prev) => (prev && prev.d === d && prev.w === w && prev.h === h ? prev : { d, w, h, pts }));
  }, []);

  useEffect(() => {
    const tr = track.current;
    if (!tr) return;
    measure();
    const ro = new ResizeObserver(() => measure());
    ro.observe(tr);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => ro.disconnect();
  }, [measure, cin]);

  useEffect(() => {
    if (!cin) return;
    gsap.registerPlugin(ScrollTrigger);
    const pin = pinRef.current;
    const tr = track.current;
    const board = cork.current;
    if (!pin || !tr || !board) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      const travel = () => Math.max(0, tr.scrollWidth - window.innerWidth);
      const slow = 0.4;
      const items = Array.from(tr.querySelectorAll<HTMLElement>('[data-card]'));

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: () => `+=${travel()}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: () => { board.style.width = `${window.innerWidth + travel() * slow + 40}px`; },
          onUpdate: (self) => {
            const i = Math.min(7, Math.floor(self.progress * 8));
            if (cnt.current) cnt.current.textContent = `${String(i + 1).padStart(2, '0')} / 08`;
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });

      // The cards move at full speed; the cork behind moves slower, which gives the wall depth.
      tl.to(tr, { x: () => -travel() }, 0).to(board, { x: () => -travel() * slow }, 0);

      // Each card swings in from its pin as it arrives, and its shadow drifts gently with the scroll.
      items.forEach((el) => {
        const r = Number(el.dataset.r) || 0;
        const shadow = el.querySelector('[data-shadow]');
        gsap.fromTo(el, { rotation: r + 4, transformOrigin: `50% ${PIN_Y}px` }, {
          rotation: r, ease: 'none',
          scrollTrigger: { trigger: el, containerAnimation: tl, start: 'left 98%', end: 'left 62%', scrub: true },
        });
        if (shadow) {
          gsap.fromTo(shadow, { x: 16 }, {
            x: -16, ease: 'none',
            scrollTrigger: { trigger: el, containerAnimation: tl, start: 'left 100%', end: 'right 0%', scrub: true },
          });
        }
      });

      return () => { board.style.width = ''; };
    });

    // Other pinned sections need their positions recalculated once this one has added its spacing.
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(raf);
      mm.revert();
    };
  }, [cin]);

  const last = cards.length - 1;

  return (
    <section id='process' data-theme='dark' aria-labelledby='process-heading' className='grain grad-plum relative bg-ink text-peach'>
      <div aria-hidden className='pointer-events-none absolute inset-x-0 top-0 h-[60%]' style={{ backgroundImage: 'radial-gradient(40% 50% at 100% 0%, rgba(141,75,232,0.22), transparent 70%), radial-gradient(35% 35% at 0% 100%, rgba(240,45,145,0.08), transparent 70%)' }} />

      <div className='relative grid gap-8 px-6 pb-12 pt-20 md:grid-cols-12 md:items-end md:gap-12 md:px-16 md:pb-16 md:pt-32'>
        <div className='md:col-span-8'>
          <p className='eyebrow'>{processIntro.eyebrow}</p>
          <h2 id='process-heading' className='mt-5 font-display text-[14vw] font-light uppercase leading-[0.92] tracking-tightest md:text-[8vw]'>{processIntro.heading}</h2>
        </div>
        <div className='md:col-span-4'>
          <div className='font-serif text-2xl italic text-bloom md:text-[1.9rem] md:leading-snug'>
            {processIntro.lines.map((l) => <p key={l}>{l}</p>)}
          </div>
          <span aria-hidden className='mt-8 hidden h-12 w-px overflow-hidden bg-peach/25 md:block'>
            <span className='scrollhint block h-full w-full bg-hot' />
          </span>
        </div>
      </div>

      <div ref={pinRef} className={`relative overflow-hidden ${cin ? 'md:h-[100svh]' : ''}`}>
        <div ref={cork} aria-hidden className='absolute left-0 top-0 h-full w-full will-change-transform' style={CORK} />
        <div aria-hidden className='pointer-events-none absolute inset-0 z-[5]' style={{ backgroundImage: 'radial-gradient(ellipse at 50% 50%, transparent 45%, rgba(23,11,29,0.55) 100%)' }} />

        {cin && (
          <div aria-hidden className='pointer-events-none absolute bottom-6 left-6 z-30 hidden bg-ink/70 px-4 py-3 md:block md:left-16'>
            <p ref={cnt} className='text-[11px] tracking-[0.3em] text-peach'>01 / 08</p>
            <div className='mt-2 h-px w-36 bg-peach/25'><div ref={bar} className='h-px origin-left bg-hot' style={{ transform: 'scaleX(0)' }} /></div>
          </div>
        )}

        <ol
          ref={track}
          className={`relative isolate flex flex-col items-center gap-16 px-6 py-16 ${cin ? 'md:absolute md:left-0 md:top-0 md:h-full md:w-max md:flex-row md:gap-[clamp(40px,7vw,120px)] md:px-[6vw] md:pb-6 md:pt-24' : 'md:py-24'}`}
        >
          {thread && (
            <svg aria-hidden width={thread.w} height={thread.h} className='pointer-events-none absolute left-0 top-0 z-20 overflow-visible'>
              <defs>
                <radialGradient id='pinhead' cx='35%' cy='30%' r='70%'>
                  <stop offset='0' stopColor='#FFFFFF' />
                  <stop offset='0.45' stopColor='#D8D2DD' />
                  <stop offset='1' stopColor='#7E7588' />
                </radialGradient>
              </defs>
              <path d={thread.d} transform='translate(1.5 3.5)' stroke='rgba(23,11,29,0.35)' strokeWidth='3' fill='none' strokeLinecap='round' />
              <path d={thread.d} stroke='#D1353B' strokeWidth='2.2' fill='none' strokeLinecap='round' />
              <path d={thread.d} stroke='rgba(255,255,255,0.28)' strokeWidth='0.7' fill='none' strokeLinecap='round' />
              {thread.pts.map((p, i) => (
                <g key={i}>
                  <ellipse cx={p.x + 2} cy={p.y + 5} rx='7' ry='3.5' fill='rgba(23,11,29,0.35)' />
                  <circle cx={p.x} cy={p.y} r='7.5' fill='url(#pinhead)' stroke='#6E6578' strokeWidth='0.8' />
                  <circle cx={p.x - 2.2} cy={p.y - 2.4} r='1.8' fill='#FFFFFF' opacity='0.85' />
                </g>
              ))}
            </svg>
          )}

          {cards.map((c, i) => {
            const photo = PHOTOS[i];
            return (
              <li
                key={c.n}
                data-card
                data-r={TILT[i]}
                data-theme='light'
                style={{ '--r': `${TILT[i]}deg`, '--drop': `${DROP[i]}px`, transform: 'rotate(var(--r))' } as React.CSSProperties}
                className={`relative z-10 w-full max-w-[440px] shrink-0 [transform-origin:50%_12px] ${cin ? 'md:w-[clamp(300px,31vw,430px)] md:[margin-top:var(--drop)]' : ''}`}
              >
                <span data-shadow aria-hidden className='absolute -inset-1 translate-y-3 bg-ink/45 blur-xl' />
                <div className='paper relative bg-peach p-3.5 pb-5 text-ink md:p-4 md:pb-6'>
                  <div className='relative aspect-[320/170] overflow-hidden bg-ink md:[@media(max-height:760px)]:aspect-[320/120]'>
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
                      <h3 className='font-display text-[17px] font-light uppercase leading-tight tracking-tight text-ink md:text-[1.1rem]'>{c.title}</h3>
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
                        {c.groups.map((g) => (
                          <div key={g.label} className='border-b border-ink/10 py-[5px]'>
                            <dt className='text-[10px] uppercase tracking-[0.2em] text-royal'>{g.label}</dt>
                            <dd className='mt-0.5 text-[13.5px] leading-snug text-ink/85'>{g.text}</dd>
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
    </section>
  );
}
