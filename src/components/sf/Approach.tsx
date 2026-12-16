'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { why } from '@/lib/homeContent';
import { SectionHeader } from './SectionHeader';

const pad = (n: number) => String(n).padStart(2, '0');
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

// IMAGES. One slot per statement. To use a real photo, add `src: '/images/approach-1.jpg'` and a descriptive `alt`.
// Real photos get a 12% violet duotone overlay so the set reads as one series. Until then the placeholder art is shown.
type Slot = { alt: string; brief: string; src?: string; art: ReactNode };

const svgStyle = { fill: 'rgb(var(--c-orchid) / .18)', stroke: 'var(--color-royal)', strokeWidth: 2, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
const hot = { stroke: 'var(--color-hot)' } as const;
const hotFill = { stroke: 'var(--color-hot)', fill: 'var(--color-hot)' } as const;

const Art = ({ children }: { children: ReactNode }) => (
  <svg viewBox='0 0 400 500' preserveAspectRatio='xMidYMid slice' className='h-full w-full' style={svgStyle} aria-hidden>{children}</svg>
);

const slots: Slot[] = [
  {
    alt: 'A designer\u2019s desk with sketches, colour swatches and a pen over a layout',
    brief: 'Designer\u2019s desk: sketches, swatches and a pen over a layout',
    art: (
      <Art>
        <rect x='70' y='110' width='200' height='270' rx='6' transform='rotate(-6 170 245)' />
        <rect x='130' y='140' width='200' height='270' rx='6' transform='rotate(5 230 275)' />
        <path d='M160 200 H290 M160 230 H260 M160 260 H280' fill='none' />
        {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={96 + i * 36} cy='440' r='13' style={i === 3 ? hotFill : undefined} />)}
        <path d='M300 90 L350 40' fill='none' style={hot} />
      </Art>
    ),
  },
  {
    alt: 'Hands at a laptop with a clean workflow on screen',
    brief: 'Hands at a laptop with a clean workflow or dashboard on screen',
    art: (
      <Art>
        <rect x='60' y='140' width='280' height='180' rx='8' />
        <path d='M30 340 H370 L350 372 H50 Z' />
        <circle cx='130' cy='210' r='14' /><circle cx='200' cy='260' r='14' style={hotFill} /><circle cx='272' cy='205' r='14' />
        <path d='M144 214 L188 254 M214 256 L258 212' fill='none' />
      </Art>
    ),
  },
  {
    alt: 'A customer booking on a phone in a caf\u00e9 or boutique',
    brief: 'A customer booking on a phone in a caf\u00e9 or boutique',
    art: (
      <Art>
        <rect x='140' y='80' width='120' height='300' rx='22' />
        <rect x='158' y='120' width='84' height='54' rx='6' />
        <rect x='158' y='186' width='84' height='20' rx='4' /><rect x='158' y='216' width='60' height='20' rx='4' />
        <rect x='158' y='320' width='84' height='28' rx='14' style={hotFill} />
        <path d='M60 430 H340' fill='none' /><path d='M100 430 V400 H150 V430' fill='none' />
      </Art>
    ),
  },
  {
    alt: 'Split macro: typography detail on one side, interface detail on the other',
    brief: 'Split macro: typography detail on one side, interface detail on the other',
    art: (
      <Art>
        <path d='M200 60 V440' fill='none' style={hot} />
        <text x='40' y='290' fontSize='150' fontFamily='serif' fontStyle='italic' style={{ fill: 'var(--color-royal)', stroke: 'none' }}>Aa</text>
        <rect x='230' y='120' width='130' height='70' rx='6' /><rect x='230' y='206' width='130' height='24' rx='4' /><rect x='230' y='244' width='84' height='24' rx='4' />
        <rect x='230' y='300' width='60' height='28' rx='14' style={hotFill} />
      </Art>
    ),
  },
  {
    alt: 'A stack of growing blocks with a seedling on top',
    brief: 'Solutions that grow: a spiral stair, seedlings in a studio window, or a stack of growing blocks',
    art: (
      <Art>
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={50 + i * 62} y={400 - (i + 1) * 52} width='54' height={(i + 1) * 52} rx='4' style={i === 4 ? { stroke: 'var(--color-hot)' } : undefined} />)}
        <path d='M327 100 C327 70 350 62 360 70 M327 100 C327 78 308 70 296 76' fill='none' style={hot} />
        <path d='M327 148 V100' fill='none' />
      </Art>
    ),
  },
];

// Image content: a real photo with a duotone overlay, or the labelled placeholder.
function Image({ s }: { s: Slot }) {
  return (
    <div className='absolute inset-0' style={{ background: 'linear-gradient(160deg, var(--color-champagne), rgb(var(--c-orchid) / .55))' }}>
      {s.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={s.src} alt={s.alt} loading='lazy' className='h-full w-full object-cover' />
      ) : (
        <>
          <div aria-hidden className='absolute inset-0'>{s.art}</div>
          <p className='absolute bottom-4 left-4 right-4 text-[11px] font-medium uppercase leading-snug tracking-[0.14em] text-royal'>
            <span className='mb-1 block text-pinktext'>Image placeholder</span>{s.brief}
          </p>
        </>
      )}
      <div aria-hidden className='pointer-events-none absolute inset-0 mix-blend-multiply' style={{ background: 'var(--color-royal)', opacity: 0.12 }} />
    </div>
  );
}

// Section: header, then a pinned three-column scene: odometer + index (left), image frame (centre), five statements (right).
// ANIMATION: the section pins and scrubs. The active statement is full ink and nudges +16px with a pink underline; the image wipes in
// from the bottom (clip-path, 0.8s) while scaling 1.15 -> 1 and drifting yPercent -8 -> 8 inside its frame; the number rolls; a progress line fills.
// Mobile and reduced motion: no pin; each statement shows its image above it and fades in.
export function Approach() {
  const ref = useRef<HTMLElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [pin, setPin] = useState(false);
  const [active, setActive] = useState(0);
  const w = why.heading.split(' ');
  const lines = [w.slice(0, -1).join(' '), w[w.length - 1]];
  const N = why.items.length;

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
    const f = () => setPin(mq.matches);
    f();
    mq.addEventListener('change', f);
    return () => mq.removeEventListener('change', f);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    if (!pin) {
      setActive(0);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const ctx = gsap.context(() => {
        gsap.from('[data-ap-row]', { opacity: 0, y: 32, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '[data-ap-list]', start: 'top 85%', once: true } });
      }, el);
      return () => ctx.revert();
    }

    const layers = Array.from(el.querySelectorAll<HTMLElement>('[data-layer]'));
    const inners = Array.from(el.querySelectorAll<HTMLElement>('[data-layer-in]'));
    const rows = Array.from(el.querySelectorAll<HTMLElement>('[data-ap-row]'));
    const fill = el.querySelector<HTMLElement>('[data-ap-fill]');
    const state = { p: 0 };
    let cur = 0;
    let z = 1;
    layers.forEach((l, i) => { l.style.clipPath = i === 0 ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)'; l.style.zIndex = i === 0 ? '1' : '0'; });

    const ctx = gsap.context(() => {
      const render = () => {
        const pos = state.p * (N - 1);
        rows.forEach((row, i) => {
          const a = Math.min(1, Math.abs(i - pos));
          const txt = row.querySelector<HTMLElement>('[data-txt]');
          const ul = row.querySelector<HTMLElement>('[data-ul]');
          if (txt) { txt.style.opacity = (1 - 0.4 * a).toFixed(2); txt.style.transform = `translateX(${(16 * (1 - a)).toFixed(1)}px)`; }
          if (ul) ul.style.transform = `scaleX(${clamp(1 - a * 1.4, 0, 1).toFixed(3)})`;
        });
        inners.forEach((n, i) => { n.style.transform = `translateY(${clamp((pos - i) * 8, -8, 8).toFixed(2)}%)`; });
        if (fill) fill.style.transform = `scaleY(${state.p.toFixed(4)})`;
        const c = Math.round(pos);
        if (c !== cur) {
          cur = c;
          setActive(c);
          const layer = layers[c];
          z += 1;
          layer.style.zIndex = String(z);
          const img = layer.querySelector<HTMLElement>('[data-layer-img]');
          gsap.fromTo(layer, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'power3.inOut', overwrite: 'auto' });
          if (img) gsap.fromTo(img, { scale: 1.15 }, { scale: 1, duration: 1.1, ease: 'power3.out', overwrite: 'auto' });
        }
      };
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top top', end: '+=320%', pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true, snap: { snapTo: 1 / (N - 1), duration: { min: 0.25, max: 0.6 }, ease: 'power2.inOut' } },
      });
      tl.to(state, { p: 1, ease: 'none', duration: 1, onUpdate: render });
      stRef.current = tl.scrollTrigger ?? null;
      render();
    }, el);
    return () => {
      ctx.revert();
      stRef.current = null;
      layers.forEach((l) => { l.style.clipPath = ''; l.style.zIndex = ''; });
      [...inners, ...rows.flatMap((r) => Array.from(r.querySelectorAll<HTMLElement>('[data-txt],[data-ul]'))), fill].forEach((n) => n?.removeAttribute('style'));
    };
  }, [pin, N]);

  const goTo = (i: number) => {
    const st = stRef.current;
    if (!st) return;
    window.scrollTo({ top: st.start + (clamp(i, 0, N - 1) / (N - 1)) * (st.end - st.start) });
  };

  return (
    <section ref={ref} id='approach' data-theme='light' aria-labelledby='ap-h' className={`sf sf-light paper relative overflow-hidden ${pin ? 'flex h-screen flex-col pb-8 pt-[132px]' : 'sf-section'}`}>
      <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(45% 50% at 0% 100%, rgb(var(--c-orchid) / .5), rgb(var(--c-hot) / .10) 45%, transparent 75%)' }} />
      <div className='sf-container w-full'>
        <SectionHeader id='ap-h' label={why.eyebrow} lines={lines} tone='light' size={pin ? 'md' : 'xl'} />
      </div>

      {pin ? (
        <div className='sf-container mt-6 grid min-h-0 w-full flex-1 grid-cols-12 gap-x-6 border-t sf-hair-l pt-6'>
          {/* Left: giant odometer + index + progress */}
          <div className='col-span-3 flex flex-col justify-between'>
            <div aria-hidden className='flex font-serif text-[clamp(7rem,13vw,13rem)] italic leading-none text-[#ff3d9a]' style={{ color: 'var(--color-hot)' }}>
              <span>0</span>
              <span className='block h-[1em] overflow-hidden'>
                <span className='block transition-transform duration-[600ms] ease-[cubic-bezier(.65,0,.35,1)]' style={{ transform: `translateY(-${(100 / N) * active}%)` }}>
                  {why.items.map((_, i) => <span key={i} className='block h-[1em]'>{i + 1}</span>)}
                </span>
              </span>
            </div>
            <span className='sr-only' aria-live='polite'>Principle {active + 1} of {N}</span>
            <div className='flex gap-5'>
              <div className='relative w-px bg-ink/15'><span data-ap-fill className='absolute inset-0 origin-top scale-y-0 bg-hot' /></div>
              <ol className='space-y-2 text-[14px] font-medium tracking-[0.08em]'>
                {why.items.map((_, i) => (
                  <li key={i}><button type='button' onClick={() => goTo(i)} className={`transition-colors duration-500 ${i === active ? 'text-pinktext' : 'text-ink/70'}`}>{pad(i + 1)} / {pad(N)}</button></li>
                ))}
              </ol>
            </div>
          </div>

          {/* Centre: tall image frame, 4:5 */}
          <div className='col-span-4 flex items-start justify-center'>
            <div className='relative aspect-[4/5] h-full max-h-[58vh] overflow-hidden rounded-[24px] border border-royal/20 shadow-[0_30px_60px_-30px_rgb(var(--c-glow)/0.45)]'>
              {slots.map((s, i) => (
                <div key={i} data-layer className='absolute inset-0'>
                  <div data-layer-in className='absolute -inset-y-[10%] inset-x-0'>
                    <div data-layer-img className='absolute inset-0'><Image s={s} /></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: five statements */}
          <ol data-ap-list className='col-span-5 flex flex-col justify-between border-b sf-hair-l'>
            {why.items.map((r, i) => (
              <li key={r} data-ap-row aria-current={active === i ? 'step' : undefined} className='flex flex-1 items-center border-t sf-hair-l'>
                <span className='relative inline-block'>
                  <span data-txt className='block font-display text-[clamp(1.5rem,2.4vw,2.25rem)] font-light leading-[1.15] tracking-[-0.02em]'>{r}</span>
                  <span data-ul aria-hidden className='absolute -bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-hot' />
                </span>
              </li>
            ))}
          </ol>
        </div>
      ) : (
        <ol data-ap-list className='sf-container mt-12 space-y-14'>
          {why.items.map((r, i) => (
            <li key={r} data-ap-row aria-current={active === i ? 'step' : undefined}>
              <div className='relative aspect-[16/10] overflow-hidden rounded-[20px] border border-royal/20'><Image s={slots[i]} /></div>
              <div className='mt-5 flex items-baseline gap-4'>
                <span aria-hidden className='font-serif text-xl italic text-pinktext'>{pad(i + 1)}</span>
                <p className='font-display text-[clamp(1.5rem,6vw,2rem)] font-light leading-[1.15] tracking-[-0.02em]'>{r}</p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
