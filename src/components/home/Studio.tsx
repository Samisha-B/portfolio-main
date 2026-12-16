'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { brand } from '@/brand.config';
import { INSIGHT_TOPICS } from '@/lib/siteContent';
import { aboutPreview, finalCta, insightsPreview, why } from '@/lib/homeContent';
import { MaskText, addMagnets, useMotion } from './motionKit';

const it = { fontStyle: 'italic' } as const;
const micro = 'text-[11px] uppercase tracking-[0.22em]';
const once = (t: string, s = 'top 85%') => ({ trigger: t, start: s, once: true });
const scrub = (t: Element | string, s = 'top bottom', e = 'bottom top') => ({ trigger: t, start: s, end: e, scrub: true });
const head = (text: string, n: number) => { const w = text.split(' '); return [w.slice(0, n).join(' '), w.slice(n).join(' ')]; };

/* ------------------------------------------------------------------ 01 OUR APPROACH ---- */
export function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const w = why.heading.split(' ');
  const l1 = w.slice(0, -1).join(' ');
  const l2 = w[w.length - 1];

  useMotion(ref, (el, c) => {
    gsap.from('[data-m=eyebrow]', { opacity: 0, y: 10, duration: 0.7, scrollTrigger: once('[data-m=head]') });
    gsap.from('[data-m=head] [data-mw]', { yPercent: 115, duration: 1.1, stagger: 0.09, ease: 'expo.out', scrollTrigger: once('[data-m=head]', 'top 80%') });
    gsap.from('[data-m=rule]', { scaleX: 0, transformOrigin: 'left center', duration: 1.4, ease: 'power2.inOut', scrollTrigger: once('[data-m=head]', 'top 70%') });
    Array.from(el.querySelectorAll<HTMLElement>('[data-m=item]')).forEach((item, i) => {
      gsap.from(item.querySelector('[data-ir]')!, { yPercent: 110, duration: 1, ease: 'expo.out', scrollTrigger: once(item as unknown as string, 'top 88%') });
      gsap.from(item.querySelector('[data-il]')!, { scaleX: 0, transformOrigin: 'left center', duration: 1.1, ease: 'power2.inOut', scrollTrigger: once(item as unknown as string, 'top 88%') });
      ScrollTrigger.create({ trigger: item, start: 'top 58%', end: 'bottom 58%', onToggle: (s) => { if (s.isActive) setActive(i); } });
    });
    setActive(0);
    gsap.fromTo('[data-m=fill]', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: scrub('[data-m=list]', 'top 58%', 'bottom 58%') });
    if (c.desk) {
      el.querySelectorAll<HTMLElement>('[data-m=hx]').forEach((n) => {
        const d = parseFloat(n.dataset.dir || '1');
        gsap.fromTo(n, { xPercent: -4 * d }, { xPercent: 4 * d, ease: 'none', scrollTrigger: scrub(el) });
      });
    }
    return () => setActive(null);
  });

  const dim = (i: number) => (active === null || active === i ? 'opacity-100' : 'opacity-30');

  return (
    <section ref={ref} data-theme='light' aria-labelledby='why-h' className='paper relative overflow-hidden bg-blush px-6 pb-24 pt-24 text-ink md:px-16 md:pb-40 md:pt-36'>
      <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(38% 45% at 0% 100%, rgba(185,138,213,0.25), transparent 70%)' }} />
      <div className='relative'>
        <p data-m='eyebrow' className='eyebrow !text-royal'>{why.eyebrow}</p>
        <h2 id='why-h' data-m='head' className='mt-6 font-display text-[17vw] font-light leading-[0.92] tracking-tightest md:text-[10.5vw]'>
          <span data-m='hx' data-dir='-1' className='block'><MaskText text={l1} /></span>
          <span data-m='hx' data-dir='1' className='block md:pl-[16vw]'><MaskText text={l2} /></span>
        </h2>
        <div data-m='rule' className='mt-10 h-px w-full bg-ink/20' />

        <div className='mt-10 md:mt-16 md:grid md:grid-cols-12 md:gap-10'>
          <div className='hidden md:col-span-4 md:block'>
            <div className='sticky top-[22vh]'>
              <div className='relative h-[16vw]'>
                {why.items.map((_, i) => (
                  <span key={i} aria-hidden className={`absolute left-0 top-0 font-serif text-[14vw] leading-none text-hot transition-[transform,opacity] duration-700 ease-out ${i === active ? 'translate-y-0 opacity-100' : i < (active ?? 0) ? '-translate-y-10 opacity-0' : 'translate-y-10 opacity-0'}`} style={it}>0{i + 1}</span>
                ))}
              </div>
              <div className='mt-8 flex items-stretch gap-5'>
                <div className='relative w-px bg-ink/15'><span data-m='fill' className='absolute inset-0 origin-top bg-hot' /></div>
                <div className='flex h-44 flex-col justify-between'>
                  {why.items.map((_, i) => (
                    <span key={i} className={`${micro} transition-colors duration-500 ${i === active ? 'text-hot' : 'text-ink/40'}`}>0{i + 1} / 05</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <ul data-m='list' className='border-b border-ink/20 md:col-span-8'>
            {why.items.map((r, i) => (
              <li key={r} data-m='item' className='group relative'>
                <span data-il className='absolute inset-x-0 top-0 h-px bg-ink/20' />
                <span aria-hidden className='pointer-events-none absolute inset-0 bg-gradient-to-r from-orchid/25 via-orchid/5 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100' />
                <div className={`relative flex items-center gap-5 py-7 transition-opacity duration-700 md:min-h-[38vh] md:gap-8 md:px-4 md:py-0 ${dim(i)}`}>
                  <span className='font-serif text-lg text-royal md:hidden' style={it}>0{i + 1}</span>
                  <div className='overflow-hidden pb-[0.12em] transition-transform duration-700 ease-out group-hover:translate-x-3'>
                    <p data-ir className='font-display text-[7vw] font-light leading-[1.08] tracking-tightest md:text-[3.2vw]'>{r}</p>
                  </div>
                  <span aria-hidden className='ml-auto hidden items-center gap-3 md:flex'>
                    <span className='h-px w-10 origin-left scale-x-0 bg-hot transition-transform duration-700 group-hover:scale-x-100' />
                    <span className='font-serif text-2xl text-hot opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-x-1 group-hover:opacity-100'>→</span>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 02 ABOUT ---- */
function Layer({ sp, depth, children }: { sp: number; depth: number; children: React.ReactNode }) {
  return (
    <div data-sp={sp} className='pointer-events-none absolute -inset-[8%]'>
      <div data-depth={depth} className='absolute inset-0'>{children}</div>
    </div>
  );
}

const swatches = ['#170B1D', '#35104F', '#C7A5E8', '#D8A8BB', '#FFF0E8', '#F02D91'];

export function AboutStudio() {
  const ref = useRef<HTMLElement>(null);
  const [a1, a2] = head(aboutPreview.heading, 2);
  const [cr, te] = aboutPreview.people;

  useMotion(ref, (el, c) => {
    gsap.from('[data-a=eyebrow]', { opacity: 0, y: 10, duration: 0.7, scrollTrigger: once('[data-a=head]') });
    gsap.from('[data-a=head] [data-mw]', { yPercent: 125, duration: 1.2, stagger: 0.08, ease: 'expo.out', scrollTrigger: once('[data-a=head]', 'top 80%') });
    gsap.from('[data-a=lead] > *', { opacity: 0, y: 22, duration: 0.9, stagger: 0.15, ease: 'power3.out', scrollTrigger: once('[data-a=lead]') });
    gsap.from('[data-show=creative]', { clipPath: 'inset(0 100% 0 0)', duration: 1.5, ease: 'expo.inOut', scrollTrigger: once('[data-show=creative]') });
    gsap.from('[data-show=tech]', { clipPath: 'inset(100% 0 0 0)', duration: 1.5, delay: 0.15, ease: 'expo.inOut', scrollTrigger: once('[data-show=tech]') });
    gsap.from('[data-draw=c]', { strokeDashoffset: 1, duration: 2, stagger: 0.2, ease: 'power2.out', scrollTrigger: once('[data-show=creative]', 'top 75%') });
    gsap.from('[data-draw=t]', { strokeDashoffset: 1, duration: 1.4, stagger: 0.08, ease: 'power2.out', scrollTrigger: once('[data-show=tech]', 'top 75%') });
    gsap.from('[data-a=cap]', { opacity: 0, y: 14, duration: 0.8, stagger: 0.2, scrollTrigger: once('[data-show=tech]', 'top 70%') });

    if (c.desk) {
      el.querySelectorAll<HTMLElement>('[data-a=hx]').forEach((n) => {
        const d = parseFloat(n.dataset.dir || '1');
        gsap.fromTo(n, { xPercent: -3 * d }, { xPercent: 3 * d, ease: 'none', scrollTrigger: scrub(el) });
      });
      el.querySelectorAll<HTMLElement>('[data-amp]').forEach((n) => {
        const a = parseFloat(n.dataset.amp || '0');
        gsap.fromTo(n, { y: a }, { y: -a, ease: 'none', scrollTrigger: scrub(el) });
      });
      el.querySelectorAll<HTMLElement>('[data-sp]').forEach((n) => {
        const s = parseFloat(n.dataset.sp || '0');
        gsap.fromTo(n, { y: s * 36 }, { y: -s * 36, ease: 'none', scrollTrigger: scrub(n.parentElement as HTMLElement) });
      });
    }

    if (c.fine) {
      const off: Array<() => void> = [];
      el.querySelectorAll<HTMLElement>('[data-show]').forEach((s) => {
        const layers = Array.from(s.querySelectorAll<HTMLElement>('[data-depth]'));
        const xx = s.querySelector<HTMLElement>('[data-xx]');
        const yy = s.querySelector<HTMLElement>('[data-yy]');
        const co = s.querySelector<HTMLElement>('[data-coord]');
        const mv = (e: PointerEvent) => {
          const r = s.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          layers.forEach((l) => {
            const d = parseFloat(l.dataset.depth || '0');
            gsap.to(l, { x: -px * d * 50, y: -py * d * 50, duration: 0.9, ease: 'power3.out', overwrite: 'auto' });
          });
          if (xx) gsap.to(xx, { x: e.clientX - r.left, opacity: 1, duration: 0.25, ease: 'power2.out', overwrite: 'auto' });
          if (yy) gsap.to(yy, { y: e.clientY - r.top, opacity: 1, duration: 0.25, ease: 'power2.out', overwrite: 'auto' });
          if (co) co.textContent = `X ${(px + 0.5).toFixed(2)}  Y ${(py + 0.5).toFixed(2)}`;
        };
        const lv = () => {
          layers.forEach((l) => gsap.to(l, { x: 0, y: 0, duration: 1, ease: 'power3.out', overwrite: 'auto' }));
          if (xx) gsap.to(xx, { opacity: 0, duration: 0.4 });
          if (yy) gsap.to(yy, { opacity: 0, duration: 0.4 });
          if (co) co.textContent = 'X 0.50  Y 0.50';
        };
        s.addEventListener('pointermove', mv);
        s.addEventListener('pointerleave', lv);
        off.push(() => { s.removeEventListener('pointermove', mv); s.removeEventListener('pointerleave', lv); });
      });
      return () => off.forEach((f) => f());
    }
  });

  return (
    <section ref={ref} data-theme='dark' aria-labelledby='about-h' className='grain relative overflow-hidden bg-ink px-6 py-24 text-peach md:px-16 md:py-36'>
      <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(45% 55% at 90% 100%, rgba(113,53,163,0.5), transparent 70%), radial-gradient(30% 35% at 8% 0%, rgba(185,138,213,0.08), transparent 70%)' }} />
      <div className='relative'>
        <p data-a='eyebrow' className='eyebrow'>{aboutPreview.eyebrow}</p>
        <h2 id='about-h' data-a='head' className='mt-6 font-display text-[15vw] font-light leading-[0.92] tracking-tightest md:text-[8.6vw]'>
          <span data-a='hx' data-dir='-1' className='block'><MaskText text={a1} /></span>
          <span data-a='hx' data-dir='1' className='block md:pl-[14vw]'><MaskText text={a2} /></span>
        </h2>

        <div data-a='lead' className='mt-12 grid gap-8 md:mt-16 md:grid-cols-12'>
          <p className='md:col-span-6 md:col-start-6 font-display text-2xl font-light leading-snug tracking-tight text-peach md:text-[2vw]'>{aboutPreview.paragraphs[0]}</p>
          <div className='md:col-span-5 md:col-start-6'>
            <p className='max-w-md text-lg text-peach/75'>{aboutPreview.paragraphs[1]}</p>
            <Link href={aboutPreview.cta.href} className='link-u mt-6 inline-block text-[12px] uppercase tracking-[0.22em]'>{aboutPreview.cta.label} <span aria-hidden>→</span></Link>
          </div>
        </div>

        <div className='mt-16 grid gap-8 md:mt-24 md:grid-cols-12 md:gap-10'>
          <div data-amp='16' className='md:col-span-7'>
            <div data-show='creative' className='relative h-[84vw] overflow-hidden border border-peach/20 md:h-[34vw]' style={{ background: 'linear-gradient(140deg, #35104F 0%, #4a1f78 55%, #7a4aa8 100%)' }}>
              <Layer sp={0.5} depth={0.25}>
                <svg viewBox='0 0 600 420' preserveAspectRatio='xMidYMid slice' className='absolute inset-0 h-full w-full' fill='none' aria-hidden>
                  <path data-draw='c' pathLength={1} style={{ strokeDasharray: 1 }} d='M-20 330 C 120 110, 290 430, 450 190 S 640 60, 650 50' stroke='#F02D91' strokeWidth='1.2' />
                  <path data-draw='c' pathLength={1} style={{ strokeDasharray: 1 }} d='M-20 370 C 140 190, 300 440, 470 240 S 640 120, 650 110' stroke='#C7A5E8' strokeOpacity='0.6' strokeWidth='1' />
                </svg>
              </Layer>
              <Layer sp={1} depth={0.6}>
                <div className='absolute left-[10%] top-[16%] h-[62%] w-[34%] -rotate-6 border border-peach/30 bg-gradient-to-br from-hot/90 to-deep shadow-2xl' />
                <div className='absolute left-[12%] top-[20%] h-[62%] w-[34%] -rotate-3 border border-peach/20' />
              </Layer>
              <Layer sp={1.6} depth={1}>
                <div className='absolute right-[9%] top-[24%] flex h-[54%] w-[30%] rotate-[5deg] flex-col justify-between bg-peach p-[1.6vw] text-ink shadow-2xl'>
                  <span className='font-serif text-[6vw] leading-none md:text-[5.4vw]' style={it}>Aa</span>
                  <span className='text-[9px] uppercase tracking-[0.22em] text-ink/60'>Type · Colour · Form</span>
                </div>
                <div className='absolute bottom-[22%] left-[46%] flex'>
                  {swatches.map((s) => <span key={s} className='h-6 w-6 border border-peach/30 md:h-[1.7vw] md:w-[1.7vw]' style={{ background: s }} />)}
                </div>
              </Layer>
              <div className='absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-ink/90 to-transparent p-5 pt-16 md:p-7 md:pt-20'>
                <p data-a='cap' className='text-[11px] uppercase tracking-[0.24em] text-peach'>{cr.role}</p>
                <p data-a='cap' className='mt-1 font-serif text-lg text-bloom md:text-xl' style={it}>Web solutions, visual identity.</p>
                <p data-a='cap' className='mt-1 text-[11px] text-peach/60'>{cr.note}</p>
              </div>
            </div>
          </div>

          <div data-amp='-14' className='md:col-span-5 md:mt-[7vw]'>
            <div data-show='tech' className='relative h-[84vw] overflow-hidden border border-peach/25 bg-ink md:h-[30vw]'>
              <Layer sp={0.3} depth={0.15}>
                <div className='absolute inset-0' style={{ backgroundImage: 'linear-gradient(rgba(255,240,232,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,240,232,0.07) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
              </Layer>
              <Layer sp={0.8} depth={0.45}>
                <svg viewBox='0 0 400 400' preserveAspectRatio='xMidYMid slice' className='absolute inset-0 h-full w-full' fill='none' stroke='#FFF0E8' aria-hidden>
                  <g strokeOpacity='0.55' strokeWidth='1'>
                    <rect data-draw='t' pathLength={1} style={{ strokeDasharray: 1 }} x='60' y='70' width='120' height='64' />
                    <rect data-draw='t' pathLength={1} style={{ strokeDasharray: 1 }} x='220' y='70' width='120' height='64' />
                    <rect data-draw='t' pathLength={1} style={{ strokeDasharray: 1 }} x='140' y='230' width='120' height='64' stroke='#F02D91' strokeOpacity='0.9' />
                    <path data-draw='t' pathLength={1} style={{ strokeDasharray: 1 }} d='M120 134 V182 H200 V230' />
                    <path data-draw='t' pathLength={1} style={{ strokeDasharray: 1 }} d='M280 134 V182 H200' />
                    <path data-draw='t' pathLength={1} style={{ strokeDasharray: 1 }} d='M200 294 V340' />
                  </g>
                  <g fill='#FFF0E8' fillOpacity='0.7' stroke='none' fontFamily='ui-monospace, monospace' fontSize='9' letterSpacing='1.5'>
                    <text x='72' y='106'>IMPLEMENTATION</text>
                    <text x='232' y='106'>INTEGRATION</text>
                    <text x='170' y='266'>SYSTEMS</text>
                  </g>
                </svg>
              </Layer>
              <span data-xx className='pointer-events-none absolute inset-y-0 left-0 z-10 w-px bg-hot/60 opacity-0' />
              <span data-yy className='pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-hot/60 opacity-0' />
              <span data-coord aria-hidden className='absolute right-4 top-4 z-10 font-mono text-[10px] tracking-[0.18em] text-peach/60'>X 0.50  Y 0.50</span>
              <div className='absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-ink to-transparent p-5 pt-16 md:p-7 md:pt-20'>
                <p data-a='cap' className='text-[11px] uppercase tracking-[0.24em] text-peach'>{te.role}</p>
                <p data-a='cap' className='mt-1 font-mono text-[12px] tracking-wide text-peach/80'>Implementation, systems.</p>
                <p data-a='cap' className='mt-1 text-[11px] text-peach/60'>{te.note}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 03 INSIGHTS ---- */
const ul = 'bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat [box-decoration-break:clone] transition-[background-size] duration-700 group-hover:bg-[length:100%_1px]';

function ArtFeatured() {
  return (
    <svg viewBox='0 0 480 340' preserveAspectRatio='xMidYMid slice' className='absolute inset-0 h-full w-full' fill='none' aria-hidden>
      {[60, 110, 160, 210, 260].map((r, i) => <circle key={r} data-draw='j' pathLength={1} style={{ strokeDasharray: 1 }} cx='60' cy='340' r={r} stroke={i === 2 ? '#F02D91' : '#C7A5E8'} strokeOpacity={i === 2 ? 0.9 : 0.35} />)}
      {[300, 330, 360, 390, 420].map((x) => <line key={x} x1={x} y1='40' x2={x} y2='300' stroke='#FFF0E8' strokeOpacity='0.12' />)}
    </svg>
  );
}

function ArtSmall({ i }: { i: number }) {
  return (
    <svg viewBox='0 0 120 120' className='absolute inset-0 h-full w-full' fill='none' stroke='#C7A5E8' aria-hidden>
      {i === 0 ? (
        <>{[0, 1, 2, 3, 4, 5].map((k) => <line key={k} x1='14' x2='106' y1={26 + k * 14} y2={26 + k * 14} strokeOpacity={k === 2 ? 1 : 0.35} stroke={k === 2 ? '#F02D91' : '#C7A5E8'} />)}</>
      ) : (
        <>
          <rect x='24' y='24' width='72' height='72' strokeOpacity='0.4' />
          <rect x='40' y='40' width='40' height='40' stroke='#F02D91' />
          <line x1='24' y1='24' x2='96' y2='96' strokeOpacity='0.3' />
        </>
      )}
    </svg>
  );
}

export function JournalSection() {
  const ref = useRef<HTMLElement>(null);
  const topics = INSIGHT_TOPICS.slice(0, 3);
  const [first, ...rest] = topics;

  useMotion(ref, (el, c) => {
    gsap.from('[data-j=eyebrow]', { opacity: 0, y: 10, duration: 0.7, scrollTrigger: once('[data-j=head]') });
    gsap.from('[data-j=head] [data-mw]', { yPercent: 120, duration: 1.2, stagger: 0.12, ease: 'expo.out', scrollTrigger: once('[data-j=head]', 'top 80%') });
    gsap.from('[data-j=lead]', { opacity: 0, y: 18, duration: 0.9, scrollTrigger: once('[data-j=head]', 'top 70%') });
    gsap.from('[data-j=feat]', { clipPath: 'inset(100% 0 0 0)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: once('[data-j=feat]') });
    gsap.from('[data-draw=j]', { strokeDashoffset: 1, duration: 1.8, stagger: 0.12, ease: 'power2.out', scrollTrigger: once('[data-j=feat]', 'top 75%') });
    gsap.from('[data-j=ftext] > *', { opacity: 0, y: 20, duration: 0.8, stagger: 0.1, scrollTrigger: once('[data-j=ftext]', 'top 90%') });
    gsap.from('[data-j=sec]', { opacity: 0, x: 50, duration: 1, stagger: 0.18, ease: 'power3.out', scrollTrigger: once('[data-j=secs]') });
    gsap.from('[data-j=cta]', { opacity: 0, y: 14, duration: 0.8, scrollTrigger: once('[data-j=cta]', 'top 95%') });
    if (c.desk) {
      gsap.fromTo('[data-j=headwrap]', { y: 24 }, { y: -24, ease: 'none', scrollTrigger: scrub(el) });
      gsap.fromTo('[data-j=featart]', { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: scrub('[data-j=feat]') });
      gsap.fromTo('[data-j=secs]', { y: 40 }, { y: -40, ease: 'none', scrollTrigger: scrub(el) });
    }
  });

  return (
    <section ref={ref} data-theme='light' aria-labelledby='journal-h' className='paper relative overflow-hidden bg-peach px-6 py-24 text-ink md:px-16 md:py-36'>
      <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(34% 40% at 100% 0%, rgba(213,139,170,0.18), transparent 70%)' }} />
      <div className='relative'>
        <div data-j='headwrap' className='flex flex-col justify-between gap-6 md:flex-row md:items-end'>
          <div>
            <p data-j='eyebrow' className='eyebrow !text-royal'>{insightsPreview.eyebrow}</p>
            <h2 id='journal-h' data-j='head' className='mt-6 font-display text-[16vw] font-light leading-[0.92] tracking-tightest md:text-[9.4vw]'><MaskText text={insightsPreview.heading} /></h2>
          </div>
          <p data-j='lead' className='max-w-sm text-ink/70 md:pb-4'>{insightsPreview.lead}</p>
        </div>

        <div className='mt-12 grid gap-10 md:mt-16 md:grid-cols-12 md:gap-12'>
          {first && (
            <Link href='/insights' className='group block md:col-span-7'>
              <div data-j='feat' className='relative aspect-[4/3] overflow-hidden bg-deep md:aspect-[16/11]'>
                <div data-j='featart' className='absolute -inset-[8%]'>
                  <div className='absolute inset-0 transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]'><ArtFeatured /></div>
                </div>
                <span className='absolute left-5 top-4 font-serif text-[22vw] leading-none text-peach/90 md:left-8 md:text-[9vw]' style={it}>01</span>
                <span className='absolute right-5 top-5 border border-hot/70 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-peach'>Coming soon</span>
              </div>
              <div data-j='ftext' className='mt-6'>
                <p className={`${micro} text-ink/60`}>{first.topic}</p>
                <p className='mt-3 max-w-[22ch] font-display text-3xl font-light leading-[1.08] tracking-tightest md:text-[3vw]'><span className={ul}>{first.title}</span></p>
                <span aria-hidden className='mt-4 inline-block font-serif text-3xl text-hot transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-2'>↗</span>
              </div>
            </Link>
          )}
          <ul data-j='secs' className='md:col-span-4 md:col-start-9 md:mt-[6vw]'>
            {rest.map((t, i) => (
              <li key={t.title} data-j='sec' className='border-t border-ink/20 last:border-b'>
                <Link href='/insights' className='group grid grid-cols-[5.5rem_1fr] items-start gap-5 py-6 md:grid-cols-[6.5rem_1fr] md:py-8'>
                  <div className='relative aspect-square overflow-hidden bg-deep'>
                    <div className='absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-125'><ArtSmall i={i} /></div>
                  </div>
                  <div>
                    <p className='flex items-center justify-between gap-3 text-[10px] uppercase tracking-[0.22em] text-ink/60'><span>0{i + 2} · {t.topic}</span><span className='text-royal'>Coming soon</span></p>
                    <p className='mt-3 font-display text-xl font-light leading-tight tracking-tightest md:text-[1.6vw]'><span className={ul}>{t.title}</span></p>
                    <span aria-hidden className='mt-3 inline-block font-serif text-xl text-hot transition-transform duration-500 group-hover:translate-x-2'>→</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div data-j='cta' className='mt-12'>
          <Link href={insightsPreview.cta.href} className='link-u text-[12px] uppercase tracking-[0.22em]'>{insightsPreview.cta.label} <span aria-hidden>→</span></Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 04 FINAL CTA ---- */
export function ChapterCta() {
  const ref = useRef<HTMLElement>(null);
  const hello = brand.email ? `mailto:${brand.email}` : '/contact';
  const [c1, c2] = head(finalCta.heading, 3);
  const pages = [0, 1, 2, 3, 4, 5, 6];

  useMotion(ref, (el, c) => {
    gsap.from('[data-c=head] [data-mw]', { yPercent: 120, duration: 1.2, stagger: 0.08, ease: 'expo.out', scrollTrigger: once('[data-c=head]', 'top 80%') });
    gsap.from('[data-c=p]', { opacity: 0, y: 18, duration: 0.9, scrollTrigger: once('[data-c=p]', 'top 92%') });
    gsap.from('[data-c=btn]', { opacity: 0, y: 26, duration: 0.9, stagger: 0.12, ease: 'power3.out', scrollTrigger: once('[data-c=p]', 'top 92%') });
    gsap.from('[data-pg]', { opacity: 0, x: 60, duration: 1.2, stagger: 0.1, ease: 'power3.out', scrollTrigger: once('[data-c=art]', 'top 85%') });
    gsap.fromTo('[data-c=fade]', { opacity: 1 }, { opacity: 0, ease: 'none', scrollTrigger: scrub(el, 'top bottom', 'top 25%') });
    gsap.fromTo('[data-c=violet]', { opacity: 0.25 }, { opacity: 1, ease: 'none', scrollTrigger: scrub(el, 'top bottom', 'center center') });

    if (c.desk) {
      gsap.fromTo('[data-c=violet]', { yPercent: 8 }, { yPercent: -8, ease: 'none', scrollTrigger: scrub(el) });
      gsap.fromTo('[data-c=headwrap]', { y: 28 }, { y: -28, ease: 'none', scrollTrigger: scrub(el) });
      gsap.fromTo('[data-c=art]', { y: 90 }, { y: -90, ease: 'none', scrollTrigger: scrub(el) });
      el.querySelectorAll<HTMLElement>('[data-pg]').forEach((p) => {
        const i = parseFloat(p.dataset.pg || '0');
        gsap.fromTo(p, { rotation: i * 2.5, transformOrigin: '0% 100%' }, { rotation: i * 6.5, transformOrigin: '0% 100%', ease: 'none', scrollTrigger: scrub(el, 'top bottom', 'bottom 30%') });
      });
    }

    if (c.fine) {
      const art = el.querySelector<HTMLElement>('[data-c=pages]');
      const glow = el.querySelector<HTMLElement>('[data-c=glow]');
      const gx = glow ? gsap.quickTo(glow, 'x', { duration: 0.8, ease: 'power3.out' }) : null;
      const gy = glow ? gsap.quickTo(glow, 'y', { duration: 0.8, ease: 'power3.out' }) : null;
      const mv = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        if (art) gsap.to(art, { x: -px * 40, y: -py * 30, duration: 1, ease: 'power3.out', overwrite: 'auto' });
        if (gx && gy && glow) { gx(e.clientX - r.left - glow.offsetWidth / 2); gy(e.clientY - r.top - glow.offsetHeight / 2); }
      };
      el.addEventListener('pointermove', mv);
      const mg = addMagnets(el);
      return () => { el.removeEventListener('pointermove', mv); mg(); };
    }
  });

  return (
    <section ref={ref} id='contact' data-theme='dark' aria-labelledby='cta-h' className='grain relative overflow-hidden px-6 py-28 text-peach md:px-16 md:py-44' style={{ background: 'linear-gradient(170deg, #35104F 0%, #2a0f40 55%, #4a1f78 100%)' }}>
      <div data-c='violet' aria-hidden className='pointer-events-none absolute -inset-y-[8%] inset-x-0' style={{ backgroundImage: 'radial-gradient(50% 60% at 90% 100%, rgba(113,53,163,0.6), transparent 70%), radial-gradient(40% 50% at 0% 0%, rgba(23,11,29,0.8), transparent 70%)' }} />
      <div data-c='glow' aria-hidden className='pointer-events-none absolute left-0 top-0 hidden h-[44vw] w-[44vw] md:block' style={{ background: 'radial-gradient(closest-side, rgba(240,45,145,0.14), transparent)' }} />
      <div data-c='fade' aria-hidden className='pointer-events-none absolute inset-x-0 top-0 z-10 h-[36vh]' style={{ background: 'linear-gradient(#FFF0E8, rgba(255,240,232,0))' }} />

      <div data-c='art' aria-hidden className='pointer-events-none absolute right-[-4vw] top-[10%] h-[70vw] w-[54vw] opacity-40 md:right-[6vw] md:top-[16%] md:h-[34vw] md:w-[27vw] md:opacity-100'>
        <div data-c='pages' className='absolute inset-0'>
          {pages.map((i) => (
            <div key={i} data-pg={i} className={`absolute inset-0 border ${i === 6 ? 'border-hot/60 bg-gradient-to-br from-hot/70 via-deep to-royal' : 'border-peach/25 bg-ink/30'}`} style={{ transform: `rotate(${i * 4.5}deg)`, transformOrigin: '0% 100%' }}>
              {i === 6 && <div className='absolute inset-x-[12%] top-[14%] space-y-3'>{[70, 90, 55, 80].map((w) => <div key={w} className='h-px bg-peach/50' style={{ width: `${w}%` }} />)}</div>}
            </div>
          ))}
        </div>
      </div>

      <div className='relative z-20'>
        <div data-c='headwrap'>
          <h2 id='cta-h' data-c='head' className='font-display text-[14vw] font-light leading-[0.94] tracking-tightest md:max-w-[62vw] md:text-[8.2vw]'>
            <span className='block'><MaskText text={c1} /></span>
            <span className='block'><MaskText text={c2} /></span>
          </h2>
        </div>
        <div className='mt-12 flex flex-col justify-between gap-10 md:mt-16 md:flex-row md:items-end'>
          <p data-c='p' className='max-w-sm text-lg text-peach/85'>{finalCta.text}</p>
          <div className='flex flex-wrap items-center gap-x-10 gap-y-6'>
            <div data-c='btn'><Link href={finalCta.cta.href} className='btn btn-accent ft-mag !px-9 !py-5'>{finalCta.cta.label}<span aria-hidden className='arr'>→</span></Link></div>
            <div data-c='btn'><a href={hello} className='link-u text-[12px] uppercase tracking-[0.22em] transition-colors duration-500 hover:text-hot'>Say hello</a></div>
          </div>
        </div>
      </div>

      <style>{`#contact .arr{display:inline-block;transition:transform .35s cubic-bezier(.2,.7,.2,1)}#contact .ft-mag:hover .arr{transform:translateX(6px)}`}</style>
    </section>
  );
}
