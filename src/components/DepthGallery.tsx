'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { reduced } from './Reveal';

// Each card sits at a fixed x/y and a starting depth (z). Scrolling pushes every card
// toward the camera: they grow, sharpen, then sweep past the viewer.
// The timeline, pin, scrub, easing, Z range and blur curve are unchanged; this pass only recolours (tokens, no hex),
// raises label contrast and adds a crawlable text list and a skip link.
// To use real photos, add `src: '/images/your-photo.jpg'` (files go in /public/images).
type Card = { x: number; y: number; w: number; z: number; ry: number; ratio: string; label: string; tone: string; src?: string };

const cards: Card[] = [
  { x: -26, y: -14, w: 18, z: -3000, ry: 6, ratio: '3/4', label: 'Bloom Studio', tone: 'bg-mid text-orchid' },
  { x: 30, y: 12, w: 20, z: -2600, ry: -6, ratio: '4/5', label: 'Fresh Nest', tone: 'bg-orchid text-deep' },
  { x: -34, y: 18, w: 19, z: -2200, ry: 6, ratio: '4/3', label: 'Haven Estates', tone: 'bg-deep text-peach ring-1 ring-inset ring-hot/60' },
  { x: 26, y: -20, w: 17, z: -1800, ry: -6, ratio: '3/4', label: 'Maison Atelier', tone: 'bg-champagne text-mid' },
  { x: -28, y: -6, w: 20, z: -1400, ry: 6, ratio: '4/5', label: 'Her Name Here', tone: 'bg-hot text-ink' },
  { x: 34, y: 6, w: 18, z: -1000, ry: -6, ratio: '4/3', label: 'Launchpad', tone: 'bg-peach text-mid' },
  { x: -36, y: 14, w: 17, z: -600, ry: 6, ratio: '3/4', label: 'Concept 07', tone: 'bg-mid text-champagne' },
  { x: 30, y: -16, w: 19, z: -200, ry: -6, ratio: '4/5', label: 'Concept 08', tone: 'bg-orchid text-ink' },
];

const TRAVEL = 3800;

export default function DepthGallery() {
  const sec = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = sec.current;
    if (!el) return;
    const els = gsap.utils.toArray<HTMLElement>('[data-card]', el);
    const head = el.querySelector<HTMLElement>('[data-head]');
    const end = el.querySelector<HTMLElement>('[data-end]');
    const endText = el.querySelector<HTMLElement>('[data-end-text]');
    const wipe = el.querySelector<HTMLElement>('[data-wipe]');
    const mob = window.innerWidth < 768;
    els.forEach((c, i) => {
      c.style.width = `${cards[i].w * (mob ? 1.9 : 1)}vw`;
      if (mob && i >= 5) c.style.display = 'none'; // fewer cards on phones
    });
    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    const lin = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
    const maxBlur = mob ? 7 : 14;

    const render = (p: number) => {
      els.forEach((c, i) => {
        const k = cards[i];
        const z = k.z + p * TRAVEL;
        const op = lin(z, -2600, -1800) * (1 - lin(z, 250, 650));
        // blur(14px) far -> 0 in the focal zone -> blur(14px) as it passes the camera
        const blur = Math.min(maxBlur, Math.max(0, (-z - 250) / 200)) + (z > 0 ? lin(z, 0, 650) * maxBlur : 0);
        c.style.transform = `translate(-50%, -50%) translate3d(${k.x}vw, ${k.y}vh, ${z}px) rotateY(${k.ry}deg)`;
        c.style.opacity = String(op);
        c.style.filter = blur > 0.4 ? `blur(${blur.toFixed(1)}px)` : 'none';
        c.style.visibility = op <= 0.01 ? 'hidden' : 'visible';
      });
      if (head) {
        head.style.opacity = String(clamp(1 - p * 3.5));
        head.style.transform = `scale(${1 + lin(p, 0.15, 0.3) * 0.08})`;
      }
      // Welcome in.: fades and scales in, holds, then a circle wipes outward into the carousel section.
      if (end) end.style.opacity = String(clamp((p - 0.78) * 6) * (1 - lin(p, 0.94, 0.99)));
      if (endText) endText.style.transform = `scale(${0.9 + 0.1 * lin(p, 0.78, 0.92)})`;
      if (wipe) wipe.style.clipPath = `circle(${(lin(p, 0.9, 1) * 150).toFixed(1)}% at 50% 50%)`;
    };

    render(0);
    if (reduced()) {
      render(0.45);
      if (head) head.style.opacity = '1';
      return;
    }
    const st = ScrollTrigger.create({ trigger: el, start: 'top top', end: '+=260%', pin: true, scrub: true, onUpdate: (s) => render(s.progress) });
    return () => st.kill();
  }, []);

  return (
    <section ref={sec} data-grid-dim data-theme='dark' aria-label='A look inside our work' className='relative h-screen overflow-hidden text-peach' style={{ background: 'linear-gradient(160deg, var(--ink-800), var(--purple-700) 60%, var(--color-royal))' }}>
      <a href='#work' className='sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-20 focus:z-50 focus:rounded-full focus:bg-hot focus:px-5 focus:py-3 focus:text-[11px] focus:font-medium focus:uppercase focus:tracking-[0.18em] focus:text-ink'>Skip animation</a>
      <div aria-hidden className='absolute inset-0' style={{ perspective: '1000px' }}>
        {cards.map((k) => (
          <div key={k.label} data-card className={`absolute left-1/2 top-1/2 overflow-hidden will-change-transform ${k.tone}`} style={{ aspectRatio: k.ratio }}>
            {k.src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={k.src} alt='' loading='lazy' className='h-full w-full object-cover' />
            ) : (
              <div className='flex h-full w-full flex-col justify-between p-3 md:p-5'>
                <span className='text-[11px] font-medium uppercase tracking-[0.18em] opacity-80'>Concept</span>
                <span className='font-serif text-xl italic leading-none md:text-3xl'>{k.label}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Crawlable list of the concepts shown flying past (screen readers and search engines). */}
      <ul className='sr-only'>
        {cards.slice(0, 6).map((k) => <li key={k.label}><a href='#work'>{k.label} (concept project)</a></li>)}
      </ul>

      <div data-head className='pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center'>
        <p className='eyebrow !text-peach/70'>Selected work</p>
        <h2 className='mt-6 max-w-[12ch] font-display text-[13vw] font-light leading-[0.95] tracking-tightest md:text-[7vw]'>
          Step <span className='font-serif font-normal italic tracking-normal text-hot'>inside</span> the work.
        </h2>
        <p className='mt-8 text-[11px] font-medium uppercase tracking-[0.18em] text-peach/70'>Keep scrolling</p>
      </div>

      <div data-end className='pointer-events-none absolute inset-0 z-10 flex items-center justify-center opacity-0'>
        <div aria-hidden className='absolute left-1/2 top-1/2 h-[40vw] w-[40vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-hot opacity-30 blur-[80px]' />
        <p data-end-text className='relative font-serif text-[12vw] italic leading-none text-peach md:text-[8vw]'>Welcome in.</p>
      </div>

      <div data-wipe aria-hidden className='pointer-events-none absolute inset-0 z-20 bg-peach' style={{ clipPath: 'circle(0% at 50% 50%)' }} />
    </section>
  );
}
