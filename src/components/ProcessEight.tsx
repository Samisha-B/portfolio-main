'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { processClosing, processIntro, processStages } from '@/lib/processContent';

// Eight-stage process. All content is plain HTML in normal document flow, so nothing depends on
// animation to be visible. A small observer only updates the sticky counter on desktop.
export default function ProcessEight() {
  const sec = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const total = processStages.length + 1;

  useEffect(() => {
    const el = sec.current;
    if (!el) return;
    const nodes = Array.from(el.querySelectorAll<HTMLElement>('[data-stage]'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.stage));
      });
    }, { rootMargin: '-40% 0px -50% 0px' });
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const pct = ((active + 1) / total) * 100;

  return (
    <section id='process' ref={sec} data-theme='dark' aria-labelledby='process-heading' className='grain grad-plum relative bg-ink px-6 py-20 text-peach md:px-16 md:py-32'>
      <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(40% 40% at 100% 0%, rgba(113,53,163,0.3), transparent 70%), radial-gradient(35% 35% at 0% 100%, rgba(213,139,170,0.08), transparent 70%)' }} />
      <div className='relative grid gap-12 md:grid-cols-12 md:gap-16'>
        <div className='md:col-span-4'>
          <div data-stage='0' className='md:sticky md:top-28'>
            <p className='eyebrow'>{processIntro.eyebrow}</p>
            <h2 id='process-heading' className='mt-5 font-display text-[12vw] font-light uppercase leading-[0.95] tracking-tightest md:text-[4.4vw]'>{processIntro.heading}</h2>
            <div className='mt-5 font-serif text-xl italic text-bloom md:text-2xl'>
              {processIntro.lines.map((l) => <p key={l}>{l}</p>)}
            </div>
            <div aria-hidden className='mt-10 hidden md:block'>
              <p className='text-xs tracking-[0.3em] text-dusty'>{String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</p>
              <div className='mt-3 h-px w-full bg-peach/20'>
                <div className='h-px bg-hot transition-[width] duration-500' style={{ width: `${pct}%` }} />
              </div>
            </div>
          </div>
        </div>

        <ol className='relative md:col-span-8'>
          <span aria-hidden className='absolute bottom-0 left-[7px] top-2 w-px bg-peach/15 md:hidden' />
          {processStages.map((s, i) => (
            <li key={s.n} data-stage={i + 1} className='relative border-t border-peach/20 py-9 pl-9 md:py-12 md:pl-0'>
              <span aria-hidden className={`absolute left-0 top-10 h-[15px] w-[15px] rounded-full border md:hidden ${active === i + 1 ? 'border-orchid bg-orchid' : 'border-peach/40 bg-ink'}`} />
              <div className='grid gap-6 md:grid-cols-12 md:gap-8'>
                <div className='md:col-span-5'>
                  <p className='text-[11px] uppercase tracking-[0.22em] text-dusty'>{s.n} / 08 — {s.label}</p>
                  <span aria-hidden className='mt-2 block font-serif text-[18vw] italic leading-none text-bloom md:text-[7vw]'>{s.n}</span>
                  <h3 className='mt-3 font-display text-2xl font-light uppercase leading-tight tracking-tight md:text-[1.9vw]'>{s.title}</h3>
                </div>
                <div className='md:col-span-7 md:pt-6'>
                  {s.items && (
                    <ul className='text-base text-peach/85'>
                      {s.items.map((it) => (
                        <li key={it} className='flex gap-3 border-b border-peach/10 py-2'>
                          <span aria-hidden className='mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-hot' />
                          {it}
                        </li>
                      ))}
                    </ul>
                  )}
                  {s.groups && (
                    <dl>
                      {s.groups.map((g) => (
                        <div key={g.label} className='border-b border-peach/10 py-3'>
                          <dt className='text-[11px] uppercase tracking-[0.22em] text-hot'>{g.label}</dt>
                          <dd className='mt-1 text-base text-peach/85'>{g.text}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {s.deliverable && (
                    <p className='mt-5 text-[11px] uppercase tracking-[0.22em]'>
                      <span className='text-dusty'>Deliverable:</span> <span className='text-peach'>{s.deliverable}</span>
                    </p>
                  )}
                </div>
              </div>
            </li>
          ))}
          <li className='border-t border-peach/20 pt-10 md:pt-14'>
            <p className='font-display text-3xl font-light uppercase leading-tight tracking-tightest md:text-[3vw]'>{processClosing.heading}</p>
            <p className='mt-3 text-lg text-peach/80'>{processClosing.text}</p>
            <Link href={processClosing.cta.href} className='btn btn-accent mt-6'>
              {processClosing.cta.label}
              <span aria-hidden className='arr'>→</span>
            </Link>
          </li>
        </ol>
      </div>
    </section>
  );
}
