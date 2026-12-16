'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { reduced } from './Reveal';

// Each card sits at a fixed x/y and a starting depth (z). Scrolling pushes every card
// toward the camera: they grow, sharpen, then sweep past the viewer.
// The timeline, pin, scrub, easing, Z range and blur curve are unchanged. The heading now crossfades with the tiles: it fades out over the first
// 12% of the scroll and the tiles fade in as it leaves, so tiles never sit around or behind the heading.
// The end moment "Welcome in." is a doorway: an Enter ring button wipes a circle outward from itself and routes to /work.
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
  const wipe = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLAnchorElement>(null);
  const router = useRouter();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = sec.current;
    if (!el) return;
    const els = gsap.utils.toArray<HTMLElement>('[data-card]', el);
    const head = el.querySelector<HTMLElement>('[data-head]');
    const end = el.querySelector<HTMLElement>('[data-end]');
    const endText = el.querySelector<HTMLElement>('[data-end-text]');
    const arc = el.querySelector<SVGCircleElement>('[data-arc]');
    const mob = window.innerWidth < 768;
    els.forEach((c, i) => {
      c.style.width = `${cards[i].w * (mob ? 1.9 : 1)}vw`;
      if (mob && i >= 5) c.style.display = 'none'; // fewer cards on phones
    });
    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    const lin = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
    const maxBlur = mob ? 7 : 14;

    const render = (p: number) => {
      // The heading is fully gone by 12.5% of the scroll; the tiles fade in as it leaves (crossfade).
      const headO = clamp(1 - p * 8);
      els.forEach((c, i) => {
        const k = cards[i];
        const z = k.z + p * TRAVEL;
        const op = lin(z, -2600, -1800) * (1 - lin(z, 250, 650)) * (1 - headO);
        // blur(14px) far -> 0 in the focal zone -> blur(14px) as it passes the camera
        const blur = Math.min(maxBlur, Math.max(0, (-z - 250) / 200)) + (z > 0 ? lin(z, 0, 650) * maxBlur : 0);
        c.style.transform = `translate(-50%, -50%) translate3d(${k.x}vw, ${k.y}vh, ${z}px) rotateY(${k.ry}deg)`;
        c.style.opacity = String(op);
        c.style.filter = blur > 0.4 ? `blur(${blur.toFixed(1)}px)` : 'none';
        c.style.visibility = op <= 0.01 ? 'hidden' : 'visible';
      });
      if (head) {
        head.style.opacity = String(headO);
        head.style.transform = `scale(${1 + lin(p, 0.02, 0.125) * 0.06})`;
      }
      // Welcome in.: scales and fades in, then holds as the doorway. The Enter ring arc draws as it arrives.
      const o = clamp((p - 0.78) * 6);
      if (end) { end.style.opacity = String(o); end.style.visibility = o < 0.02 ? 'hidden' : 'visible'; }
      if (endText) endText.style.transform = `scale(${0.9 + 0.1 * lin(p, 0.78, 0.92)})`;
      if (arc) arc.style.strokeDashoffset = String(1 - lin(p, 0.84, 0.97));
    };

    render(0);
    if (reduced()) {
      render(0.45);
      if (head) head.style.opacity = '1';
      return;
    }
    const st = ScrollTrigger.create({ trigger: el, start: 'top top', end: '+=260%', pin: true, scrub: true, onUpdate: (s) => render(s.progress) });

    // Magnetic pull on the Enter ring (fine pointers).
    const b = btn.current;
    let off = () => {};
    if (b && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const xt = gsap.quickTo(b, 'x', { duration: 0.4, ease: 'power3.out' });
      const yt = gsap.quickTo(b, 'y', { duration: 0.4, ease: 'power3.out' });
      const mv = (e: PointerEvent) => {
        const r = b.getBoundingClientRect();
        xt(Math.max(-8, Math.min(8, (e.clientX - (r.left + r.width / 2)) * 0.25)));
        yt(Math.max(-8, Math.min(8, (e.clientY - (r.top + r.height / 2)) * 0.25)));
      };
      const lv = () => { xt(0); yt(0); };
      b.addEventListener('pointermove', mv);
      b.addEventListener('pointerleave', lv);
      off = () => { b.removeEventListener('pointermove', mv); b.removeEventListener('pointerleave', lv); };
    }
    return () => { st.kill(); off(); };
  }, []);

  // Page transition: a circular clip-path wipe grows from the clicked ring (0.9s), then routes to /work.
  const enter = (e: React.MouseEvent) => {
    e.preventDefault();
    const w = wipe.current;
    const b = btn.current;
    if (!w || !b || reduced()) { router.push('/work'); return; }
    const r = b.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    w.style.display = 'block';
    gsap.fromTo(w, { clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(150vmax at ${x}px ${y}px)`, duration: 0.9, ease: 'power3.inOut', onComplete: () => router.push('/work') });
  };

  return (
    <section ref={sec} data-grid-dim data-theme='dark' aria-label='A look inside our work' className='relative h-screen overflow-hidden text-peach' style={{ background: 'linear-gradient(160deg, var(--ink-800), var(--purple-700) 60%, var(--color-royal))' }}>
      <a href='#work-doorway' className='sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:left-4 focus-visible:top-28 focus-visible:z-50 focus-visible:rounded-full focus-visible:bg-hot focus-visible:px-5 focus-visible:py-3 focus-visible:text-[11px] focus-visible:font-medium focus-visible:uppercase focus-visible:tracking-[0.18em] focus-visible:text-ink'>Skip animation</a>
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
        {cards.slice(0, 6).map((k) => <li key={k.label}><Link href='/work'>{k.label} (concept project)</Link></li>)}
      </ul>

      <div data-head className='pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center'>
        <p className='eyebrow !text-peach/70'>Selected work</p>
        <h2 className='mt-6 max-w-[12ch] font-display text-[13vw] font-light leading-[0.95] tracking-tightest md:text-[7vw]'>
          Step <span className='font-serif font-normal italic tracking-normal text-hot'>inside</span> the work.
        </h2>
        <p className='mt-8 text-[11px] font-medium uppercase tracking-[0.18em] text-peach/70'>Keep scrolling</p>
      </div>

      <div data-end className='pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center opacity-0' style={{ visibility: 'hidden' }}>
        <div aria-hidden className='absolute left-1/2 top-1/2 h-[40vw] w-[40vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-hot opacity-30 blur-[80px]' />
        <p data-end-text className='relative font-serif text-[12vw] italic leading-none text-peach md:text-[8vw]'>Welcome in.</p>
        <Link ref={btn} href='/work' onClick={enter} aria-label='Enter the work: view all selected work' className='pointer-events-auto relative mt-10 flex h-24 w-24 items-center justify-center rounded-full border border-peach/25 text-[11px] font-medium uppercase tracking-[0.14em] text-peach transition-colors duration-500 hover:bg-hot hover:text-ink focus-visible:bg-hot focus-visible:text-ink'>
          <svg aria-hidden viewBox='0 0 96 96' className='absolute inset-0 -rotate-90'>
            <circle data-arc cx='48' cy='48' r='46' fill='none' stroke='var(--color-hot)' strokeWidth='2' pathLength={1} strokeDasharray='1' strokeDashoffset='1' />
          </svg>
          <span className='relative'>Enter <span aria-hidden>→</span></span>
        </Link>
      </div>

      <div ref={wipe} aria-hidden className='pointer-events-none fixed inset-0 z-[300] bg-peach' style={{ display: 'none', clipPath: 'circle(0px at 50% 50%)' }} />
    </section>
  );
}
