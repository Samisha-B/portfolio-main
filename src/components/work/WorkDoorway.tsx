'use client';
import { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { Words } from '../Reveal';
import { useMotion } from '../home/motionKit';
import { PROJECTS } from '@/lib/siteContent';

const tones = ['bg-mid text-orchid', 'bg-orchid text-deep', 'bg-champagne text-mid'];
// The stage has top padding and gentler parallax so no card ever slides under the header or the curved divider above.
const layout = [
  { cls: 'left-[2%] top-[26%] w-[44%] -rotate-6', speed: 22 },
  { cls: 'left-[30%] top-[12%] w-[44%] rotate-3', speed: 34 },
  { cls: 'left-[54%] top-[32%] w-[44%] -rotate-2', speed: 14 },
];

// Bright band after the tunnel (about 70vh): the way into the Work page.
// ANIMATION: three tilted concept cards peek in at different parallax speeds and tilt toward the cursor.
export function WorkDoorway() {
  const ref = useRef<HTMLElement>(null);
  const list = PROJECTS.slice(0, 3);

  useMotion(ref, (el, c) => {
    gsap.from('[data-wd=copy] > *', { opacity: 0, y: 24, duration: 0.9, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 75%', once: true } });
    gsap.from('[data-wd=card]', { opacity: 0, x: 80, rotate: 0, duration: 1, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 75%', once: true } });
    if (c.desk) {
      el.querySelectorAll<HTMLElement>('[data-speed]').forEach((n) => {
        const s = parseFloat(n.dataset.speed || '0');
        gsap.fromTo(n, { y: s }, { y: -s, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    }
    if (c.fine) {
      const stage = el.querySelector<HTMLElement>('[data-wd=stage]');
      if (!stage) return;
      const cards = Array.from(el.querySelectorAll<HTMLElement>('[data-tilt]'));
      const mv = (e: PointerEvent) => {
        const r = stage.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        cards.forEach((n, i) => gsap.to(n, { rotateY: px * 14 * (i + 1) * 0.6, rotateX: -py * 10, transformPerspective: 900, duration: 0.7, ease: 'power3.out', overwrite: 'auto' }));
      };
      const lv = () => cards.forEach((n) => gsap.to(n, { rotateX: 0, rotateY: 0, duration: 0.9, ease: 'power3.out' }));
      stage.addEventListener('pointermove', mv);
      stage.addEventListener('pointerleave', lv);
      return () => { stage.removeEventListener('pointermove', mv); stage.removeEventListener('pointerleave', lv); };
    }
  });

  return (
    <section ref={ref} id='work-doorway' data-theme='light' aria-labelledby='wd-h' className='paper relative overflow-hidden bg-peach px-6 text-ink md:px-16' style={{ paddingTop: 'clamp(120px,12vw,168px)', paddingBottom: 'clamp(96px,10vw,140px)' }}>
      <svg aria-hidden viewBox='0 0 1440 70' preserveAspectRatio='none' className='pointer-events-none absolute inset-x-0 top-0 h-12 w-full md:h-16' style={{ fill: 'var(--ink-800)' }}>
        <path d='M0 0 H1440 V22 Q720 80 0 22 Z' />
      </svg>
      <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(40% 45% at 0% 100%, rgb(var(--c-orchid) / 0.4), rgb(var(--c-hot) / 0.08) 50%, transparent 75%)' }} />
      <div className='relative mx-auto grid max-w-[1280px] items-center gap-12 md:min-h-[50vh] md:grid-cols-12'>
        <div data-wd='copy' className='md:col-span-5'>
          <p className='eyebrow !text-royal'>(02) Selected work</p>
          <h2 id='wd-h' className='emph mt-4 font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-light leading-[1.02] tracking-tightest'>
            <Words as='span' text='Six concepts, built like *client work.*' />
          </h2>
          <p className='mt-5 max-w-sm text-base text-ink/80'>These are concept projects, not client work. They show how we think about brands, websites and enquiry flows.</p>
          <div className='mt-8'>
            <Link href='/work' className='btn btn-accent'>View all work <span aria-hidden className='arr'>→</span></Link>
          </div>
        </div>
        <div data-wd='stage' className='relative h-[340px] pt-8 md:col-span-7 md:h-[440px]' aria-hidden>
          {list.map((p, i) => (
            <div key={p.slug} data-speed={layout[i].speed} className={`absolute ${layout[i].cls}`}>
              <div data-wd='card'>
                <div data-tilt className={`flex aspect-[4/5] flex-col justify-between p-4 shadow-[0_30px_50px_-24px_rgb(var(--c-glow)/0.5)] ${tones[i]}`}>
                  <span className='text-[11px] font-medium uppercase tracking-[0.18em] opacity-80'>Concept</span>
                  <span className='font-serif text-2xl italic leading-[0.95] md:text-3xl'>{p.name}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
