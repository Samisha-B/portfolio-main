'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Words, reduced } from '../Reveal';
import { BtnLink } from '../ui';
import Orb from '../Orb';
import { problem } from '@/lib/homeContent';

const items = problem.items;
const n = items.length;

// A segmented dial: one segment per problem, a needle that turns to the active one.
function Dial({ active }: { active: number }) {
  const seg = 100 / n;
  const deg = ((active + 0.5) / n) * 360;
  return (
    <div aria-hidden className='relative hidden h-[132px] w-[132px] md:block'>
      <svg viewBox='0 0 140 140' className='h-full w-full -rotate-90'>
        {items.map((it, i) => (
          <circle
            key={it.t}
            cx='70'
            cy='70'
            r='58'
            fill='none'
            pathLength={100}
            strokeWidth='3'
            strokeLinecap='butt'
            strokeDasharray={`${seg - 3} ${100 - seg + 3}`}
            strokeDashoffset={-i * seg}
            className={`transition-[stroke] duration-700 ${i === active ? 'stroke-hot' : 'stroke-ink/20'}`}
          />
        ))}
        <g style={{ transform: `rotate(${deg + 90}deg)`, transformOrigin: '70px 70px', transition: 'transform 0.8s cubic-bezier(0.76,0,0.24,1)' }}>
          <circle cx='70' cy='8' r='5' className='fill-orchid stroke-ink' strokeWidth='1.5' />
        </g>
      </svg>
      <div className='absolute inset-0 flex flex-col items-center justify-center'>
        <span className='font-serif text-3xl italic leading-none text-ink'>{String(active + 1).padStart(2, '0')}</span>
        <span className='mt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-ink/70'>of {String(n).padStart(2, '0')}</span>
      </div>
    </div>
  );
}

export function Problem() {
  const sec = useRef<HTMLElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const sphere = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = sec.current;
    const ol = list.current;
    if (!el || !ol) return;
    const rows = Array.from(ol.querySelectorAll<HTMLElement>('[data-row]'));

    const seenIo = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setSeen(true);
    }, { threshold: 0.25 });
    seenIo.observe(el);

    // The row crossing the middle of the viewport becomes the active one.
    const rowIo = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.row));
      });
    }, { rootMargin: '-42% 0px -42% 0px' });
    rows.forEach((r) => rowIo.observe(r));

    let ctx: gsap.Context | undefined;
    if (reduced()) {
      gsap.set(el.querySelectorAll('[data-edge]'), { strokeDashoffset: 0 });
      gsap.set(el.querySelectorAll('[data-rail]'), { scaleY: 1 });
    } else {
      ctx = gsap.context(() => {
        gsap.from(rows, { opacity: 0, y: 40, duration: 0.9, ease: 'power3.out', stagger: 0.12, scrollTrigger: { trigger: ol, start: 'top 85%', once: true } });
        gsap.fromTo('[data-rail]', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: ol, start: 'top 70%', end: 'bottom 60%', scrub: true } });
        gsap.fromTo('[data-edge]', { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'bottom 98%', end: 'bottom 60%', scrub: true } });
      }, el);
    }

    // Mouse parallax (+-16px) on the glossy sphere, fine pointers only.
    let mv: ((e: PointerEvent) => void) | undefined;
    const sp = sphere.current;
    if (sp && !reduced() && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const xt = gsap.quickTo(sp, 'x', { duration: 1.2, ease: 'power3.out' });
      const yt = gsap.quickTo(sp, 'y', { duration: 1.2, ease: 'power3.out' });
      mv = (e: PointerEvent) => {
        xt((e.clientX / window.innerWidth - 0.5) * 32);
        yt((e.clientY / window.innerHeight - 0.5) * 32);
      };
      window.addEventListener('pointermove', mv);
    }
    return () => {
      seenIo.disconnect();
      rowIo.disconnect();
      ctx?.revert();
      if (mv) window.removeEventListener('pointermove', mv);
    };
  }, []);

  return (
    <section ref={sec} data-seen={seen} data-theme='light' className='paper relative overflow-hidden bg-peach px-6 text-ink md:px-16' style={{ paddingTop: 'clamp(96px,12vw,160px)', paddingBottom: 'clamp(96px,12vw,160px)' }}>
      <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(42% 48% at 100% 0%, rgb(var(--c-orchid) / 0.32), transparent 70%), radial-gradient(36% 40% at 0% 100%, rgb(var(--c-hot) / 0.12), transparent 70%)' }} />
      <div aria-hidden className='pointer-events-none absolute inset-x-0 top-0 h-24' style={{ background: 'linear-gradient(var(--ink-900), transparent)' }} />
      <div ref={sphere} aria-hidden className='pointer-events-none absolute inset-0'>
        <Orb className='-right-[2vw] top-[16%]' size='7vw' amount={14} tone='violet' />
      </div>
      <Orb className='left-[2vw] bottom-[20%]' size='2.6vw' amount={-20} tone='glass' depth={1.8} float={7} />
      <div className='relative mx-auto grid max-w-[1280px] gap-10 md:grid-cols-12 md:gap-x-12'>
        <div className='md:sticky md:top-28 md:col-span-4 md:self-start'>
          <p className='eyebrow !text-royal'>{problem.eyebrow}</p>
          <Words as='h2' text={problem.heading} className='emph mt-4 font-display text-[clamp(2.25rem,5vw,4.25rem)] font-light leading-[1.02] tracking-tightest' />
          <p className='mt-5 max-w-sm text-base text-ink/80 md:text-lg'>{problem.lead}</p>
          <div className='mt-7 flex items-center gap-8'>
            <Dial active={active} />
            <BtnLink tone='accent' href={problem.cta.href}>{problem.cta.label}</BtnLink>
          </div>
        </div>

        <ol ref={list} className='relative border-b border-ink/15 pl-5 md:col-span-8 md:pl-8'>
          <span aria-hidden className='absolute left-0 top-0 h-full w-px bg-ink/10'>
            <span data-rail className='absolute inset-0 origin-top bg-hot' />
          </span>
          {items.map((it, i) => {
            const on = i === active;
            return (
              <li key={it.t} data-row={i} aria-current={on ? 'true' : undefined} onMouseEnter={() => setActive(i)} className='group relative border-t border-ink/15'>
                <span aria-hidden className={`pointer-events-none absolute inset-0 border-l-2 border-hot bg-champagne transition-opacity duration-500 ${on ? 'opacity-100' : 'opacity-0'}`} />
                {/* Inactive rows sit at 60% opacity in full ink, which still clears 4.5:1 on peach. */}
                <div className={`relative grid grid-cols-[2.25rem_1fr] items-baseline gap-x-3 py-4 transition-opacity duration-500 md:grid-cols-12 md:gap-x-6 md:py-6 ${on ? 'opacity-100' : 'opacity-60'}`}>
                  <span className={`font-serif text-lg italic transition-colors duration-500 md:col-span-1 ${on ? 'text-hot' : 'text-ink'}`}>{String(i + 1).padStart(2, '0')}</span>
                  <h3 className={`font-display text-xl font-light leading-tight tracking-tight text-ink transition-transform duration-500 md:col-span-6 md:text-[1.75rem] ${on ? 'translate-x-2' : ''}`}>{it.t}</h3>
                  <p className='col-start-2 mt-1 text-sm leading-snug text-ink md:col-span-5 md:col-start-auto md:mt-0'>{it.d}</p>
                </div>
                <span aria-hidden className={`absolute bottom-0 left-0 h-px w-full origin-left bg-hot transition-transform duration-700 ${on ? 'scale-x-100' : 'scale-x-0'}`} />
              </li>
            );
          })}
        </ol>
      </div>

      <svg aria-hidden viewBox='0 0 1440 64' preserveAspectRatio='none' className='pointer-events-none absolute inset-x-0 bottom-0 h-12 w-full md:h-16'>
        <path d='M0 64V40Q720 -12 1440 40V64Z' className='fill-ink' />
        <path data-edge d='M0 40Q720 -12 1440 40' pathLength={1} fill='none' className='stroke-orchid' strokeWidth='2' strokeDasharray='1' strokeDashoffset='1' />
      </svg>
    </section>
  );
}
