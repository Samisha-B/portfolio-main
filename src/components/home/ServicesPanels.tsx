'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Words } from '../Reveal';
import { BtnLink, TextLink } from '../ui';
import { SERVICES } from '@/lib/siteContent';
import { serviceCards } from '@/lib/serviceCards';
import { servicesIntro } from '@/lib/homeContent';

// "Four ways we help": one pinned scene (about 320vh). Four cards are visible as soon as the section enters, then expand one after another as you scroll.
// Desktop with motion: pinned + scrubbed, panels are an accessible accordion (aria-expanded, arrow keys, click scrolls to the state).
// Mobile and reduced motion: a plain stack (cards stick one over another), everything visible.
// All descriptions stay in the DOM when collapsed (opacity 0 + inert, never display:none).
const STARTS = [0.12, 0.34, 0.56, 0.78]; // timeline position where each panel starts expanding
const TARGETS = [0.2, 0.44, 0.66, 0.92]; // scroll progress used when jumping to a panel
const bounds = [0.1, 0.33, 0.55, 0.77]; // active panel thresholds while scrolling

const skin = [
  { cls: 'text-peach bg-gradient-to-br from-royal to-mid', style: undefined },
  { cls: 'text-peach', style: { background: 'radial-gradient(60% 50% at 80% 90%, rgb(var(--c-hot) / 0.35), transparent 70%), linear-gradient(160deg, var(--ink-900), var(--color-royal))' } },
  { cls: 'border border-royal/30 bg-pearl text-ink', style: undefined },
  { cls: 'text-peach', style: { background: 'radial-gradient(55% 50% at 15% 95%, rgb(var(--c-hot) / 0.30), transparent 70%), linear-gradient(160deg, var(--purple-700), var(--ink-900))' } },
];

function VisualBrand() {
  return (
    <div aria-hidden className='relative h-28 w-full'>
      <div className='absolute left-0 top-[6%] aspect-square h-[78%] rounded-full border border-white/25' />
      <div className='orb orb-violet absolute left-[22%] top-0 aspect-square h-full' />
    </div>
  );
}

function VisualWeb() {
  return (
    <div aria-hidden className='w-full max-w-[18rem] border border-white/25'>
      <div className='flex gap-1.5 border-b border-white/25 p-2'>
        {[0, 1, 2].map((k) => <span key={k} className={`h-1.5 w-1.5 rounded-full border ${k === 0 ? 'border-hot bg-hot' : 'border-white/40'}`} />)}
      </div>
      <div className='space-y-2 p-3'>
        <div data-type className='h-2 w-2/3 origin-left bg-white/40' />
        <div data-type className='h-2 w-1/2 origin-left bg-white/25' />
        <div data-type className='h-6 w-20 origin-left rounded-[3px] bg-hot' />
      </div>
    </div>
  );
}

function VisualNodes() {
  const d = { strokeDasharray: 1 } as const;
  return (
    <svg aria-hidden viewBox='0 0 300 140' className='h-28 w-full max-w-[18rem]' fill='none' stroke='currentColor'>
      <g strokeOpacity='0.55'>
        <rect data-draw pathLength={1} style={d} x='10' y='14' width='84' height='36' />
        <rect data-draw pathLength={1} style={d} x='206' y='14' width='84' height='36' />
        <path data-draw pathLength={1} style={d} d='M52 50 V84 H150 V96' />
        <path data-draw pathLength={1} style={d} d='M248 50 V84 H150' />
      </g>
      <rect data-draw pathLength={1} style={d} x='108' y='96' width='84' height='36' stroke='var(--color-hot)' strokeWidth='1.5' />
    </svg>
  );
}

function VisualChart() {
  const d = { strokeDasharray: 1 } as const;
  return (
    <svg aria-hidden viewBox='0 0 300 140' className='h-28 w-full max-w-[18rem]' fill='none' stroke='currentColor'>
      <g strokeOpacity='0.55'>
        <path data-draw pathLength={1} style={d} d='M20 120 H280' />
        <rect data-draw pathLength={1} style={d} x='40' y='88' width='28' height='32' />
        <rect data-draw pathLength={1} style={d} x='90' y='72' width='28' height='48' />
        <rect data-draw pathLength={1} style={d} x='140' y='56' width='28' height='64' />
        <rect data-draw pathLength={1} style={d} x='190' y='38' width='28' height='82' />
      </g>
      <path data-draw pathLength={1} style={d} d='M54 80 L104 62 L154 46 L204 26 L254 14' stroke='var(--color-hot)' strokeWidth='1.5' />
    </svg>
  );
}

const visuals = [VisualBrand, VisualWeb, VisualNodes, VisualChart];

export function ServicesPanels() {
  const ref = useRef<HTMLElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [pin, setPin] = useState(false);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
    const f = () => setPin(mq.matches);
    f();
    mq.addEventListener('change', f);
    return () => mq.removeEventListener('change', f);
  }, []);

  useEffect(() => {
    if (!pin) { setActive(-1); return; }
    gsap.registerPlugin(ScrollTrigger);
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const panels = Array.from(el.querySelectorAll<HTMLElement>('[data-sp]'));
      const labels = Array.from(el.querySelectorAll<HTMLElement>('[data-sl]'));
      const contents = Array.from(el.querySelectorAll<HTMLElement>('[data-sc]'));
      gsap.set(panels, { flexGrow: 1 });
      gsap.set(contents, { opacity: 0 });
      // The cards are visible as soon as the section enters (a short rise, never an empty screen).
      gsap.from(panels, { y: 50, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: el, start: 'top top', end: '+=320%', pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true,
          onUpdate: (s) => { const p = s.progress; setActive(p < bounds[0] ? -1 : p < bounds[1] ? 0 : p < bounds[2] ? 1 : p < bounds[3] ? 2 : 3); },
        },
      });
      stRef.current = tl.scrollTrigger ?? null;
      STARTS.forEach((t, i) => {
        const c = contents[i];
        tl.fromTo(panels[i], { flexGrow: 1 }, { flexGrow: 4, duration: 0.08 }, t);
        tl.to(labels[i], { opacity: 0, duration: 0.04 }, t);
        if (i > 0) {
          tl.fromTo(panels[i - 1], { flexGrow: 4 }, { flexGrow: 1, duration: 0.08 }, t);
          tl.to(contents[i - 1], { opacity: 0, duration: 0.04 }, t);
          tl.to(labels[i - 1], { opacity: 1, duration: 0.04 }, t + 0.05);
        }
        tl.fromTo(c, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.07 }, t + 0.04);
        tl.fromTo(c.querySelectorAll('[data-bl]'), { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.05, stagger: 0.015 }, t + 0.06);
        tl.fromTo(c.querySelectorAll('[data-dash]'), { scaleX: 0 }, { scaleX: 1, transformOrigin: 'left center', duration: 0.05, stagger: 0.015 }, t + 0.06);
        const type = c.querySelectorAll('[data-type]');
        if (type.length) tl.fromTo(type, { scaleX: 0 }, { scaleX: 1, duration: 0.06, stagger: 0.02 }, t + 0.07);
        const draw = c.querySelectorAll('[data-draw]');
        if (draw.length) tl.fromTo(draw, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.08, stagger: 0.02 }, t + 0.07);
      });
    }, el);
    return () => { ctx.revert(); stRef.current = null; };
  }, [pin]);

  const goTo = (i: number) => {
    const st = stRef.current;
    if (!st) return;
    window.scrollTo({ top: st.start + TARGETS[i] * (st.end - st.start) });
  };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const j = Math.min(SERVICES.length - 1, Math.max(0, i + (e.key === 'ArrowRight' ? 1 : -1)));
    e.preventDefault();
    goTo(j);
    ref.current?.querySelectorAll<HTMLButtonElement>('[data-sb]')[j]?.focus();
  };

  return (
    <section ref={ref} id='services' data-theme='light' aria-labelledby='svc-h' className={`paper relative overflow-hidden bg-peach px-6 text-ink md:px-16 ${pin ? 'flex h-screen flex-col pb-16 pt-28' : ''}`} style={pin ? undefined : { paddingBlock: 'clamp(96px,12vw,160px)' }}>
      <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(40% 45% at 0% 100%, rgb(var(--c-orchid) / 0.35), rgb(var(--c-hot) / 0.08) 50%, transparent 75%)' }} />
      <div className='relative mx-auto w-full max-w-[1280px]'>
        <p className='eyebrow !text-royal'>{servicesIntro.eyebrow}</p>
        <Words as='h2' text={servicesIntro.heading} className='emph mt-3 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-light leading-[1] tracking-tightest' />
        <span id='svc-h' className='sr-only'>{servicesIntro.heading.replace(/\*/g, '')}</span>
      </div>

      <div className={`relative mx-auto mt-5 flex w-full max-w-[1280px] gap-4 ${pin ? 'min-h-0 flex-1 flex-row' : 'flex-col'}`}>
        {SERVICES.map((s, i) => {
          const V = visuals[i] ?? VisualBrand;
          const card = serviceCards[s.slug] ?? { line: s.short, bullets: s.deliverables.slice(0, 3) };
          const on = pin && active === i;
          const light = i === 2;
          const dash = light ? 'bg-pinktext' : 'bg-hot';
          return (
            <article
              key={s.slug}
              id={s.slug}
              data-sp
              className={`relative min-w-0 overflow-hidden rounded-[24px] ${skin[i]?.cls ?? skin[0].cls} ${pin ? 'h-full basis-0' : 'sticky min-h-[60vh] p-6'}`}
              style={{ ...(skin[i]?.style ?? {}), ...(pin ? {} : { top: `calc(120px + ${i * 16}px)` }) }}
            >
              {pin && (
                <button
                  type='button'
                  data-sb
                  aria-expanded={on}
                  aria-controls={`svc-panel-${i}`}
                  aria-label={`Show ${s.name}`}
                  onClick={() => goTo(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  className='absolute inset-0 z-10 cursor-pointer rounded-[24px]'
                >
                  <span data-sl className='pointer-events-none absolute inset-0 flex flex-col items-center justify-between py-8'>
                    <span className='font-serif text-3xl italic'>{s.n}</span>
                    <span className='font-display text-2xl font-light tracking-tight [text-orientation:mixed] [writing-mode:vertical-rl] rotate-180'>{s.name}</span>
                    <span aria-hidden className='text-2xl'>+</span>
                  </span>
                </button>
              )}

              {/* Open card: two columns. Left: number, title, one line, button. Right: three bullets (and a small visual on tall screens). */}
              <div
                id={`svc-panel-${i}`}
                data-sc
                {...({ inert: pin && !on ? '' : undefined } as object)}
                className={pin ? 'absolute inset-y-0 left-0 z-20 grid w-[min(48vw,660px)] grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] items-center gap-8 p-10' : 'relative grid gap-6'}
              >
                <div>
                  <span className={`font-serif text-2xl italic md:text-4xl ${light ? 'text-pinktext' : 'text-hot'}`}>{s.n}</span>
                  <h3 className='mt-3 font-display text-[clamp(1.5rem,2.2vw,2.25rem)] font-light leading-[1.05] tracking-tightest'>{s.name}</h3>
                  <p className={`mt-4 max-w-sm text-base leading-snug md:text-[17px] ${light ? 'text-ink/80' : 'text-peach/85'}`}>{card.line}</p>
                  <div className='mt-6'>
                    {s.live
                      ? <BtnLink href={`/services/${s.slug}`} tone={light ? 'ink' : 'dark'}>Explore<span className='sr-only'> {s.name}</span></BtnLink>
                      : <TextLink href={`/services/${s.slug}`}>What is coming</TextLink>}
                  </div>
                </div>
                <div>
                  <ul className='text-[15px]'>
                    {card.bullets.map((d) => (
                      <li key={d} data-bl className={`flex items-center gap-3 border-t py-3 ${light ? 'border-ink/15' : 'border-white/[0.15]'}`}>
                        <span data-dash aria-hidden className={`block h-px w-3 shrink-0 ${dash}`} />{d}
                      </li>
                    ))}
                  </ul>
                  <div className='mt-5 hidden [@media(min-height:800px)]:block'><V /></div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <svg aria-hidden viewBox='0 0 1440 64' preserveAspectRatio='none' className='pointer-events-none absolute inset-x-0 bottom-0 z-0 h-16 w-full' style={{ fill: 'var(--ink-800)' }}>
        <path d='M0 64V40Q720 -12 1440 40V64Z' />
      </svg>
    </section>
  );
}
