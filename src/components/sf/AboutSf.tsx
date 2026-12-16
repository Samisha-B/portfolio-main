'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { aboutPreview } from '@/lib/homeContent';
import { useMotion } from '../home/motionKit';
import { SectionHeader } from './SectionHeader';
import { SfTextLink } from './Button';
import { SfCard } from './Card';

const swatches = ['#14081f', '#3a1673', '#6b2fc0', '#fdf1ee', '#ff3d9a'];
const draw = { strokeDasharray: 1 } as const;

export function AboutSf() {
  const ref = useRef<HTMLElement>(null);
  const w = aboutPreview.heading.split(' ');
  const lines = [w.slice(0, 2).join(' '), w.slice(2).join(' ')];
  const [cr, te] = aboutPreview.people;

  useMotion(ref, (el, c) => {
    const on = (t: string | Element, s = 'top 85%') => ({ trigger: t, start: s, once: true });
    gsap.from('[data-ab=copy] > *', { opacity: 0, y: 22, duration: 0.9, stagger: 0.12, ease: 'power3.out', scrollTrigger: on('[data-ab=copy]') });
    gsap.from('[data-ab=card]', { opacity: 0, y: 50, duration: 1, stagger: 0.15, ease: 'power3.out', scrollTrigger: on('[data-ab=cards]') });
    // ANIMATION: blueprint lines draw in sequentially, then SYSTEMS pulses once.
    const tl = gsap.timeline({ scrollTrigger: on('[data-ab=tech]', 'top 75%') });
    tl.from('[data-draw]', { strokeDashoffset: 1, duration: 1, stagger: 0.18, ease: 'power2.out' })
      .fromTo('[data-sys]', { scale: 1 }, { scale: 1.06, duration: 0.35, yoyo: true, repeat: 1, transformOrigin: '50% 50%', ease: 'power2.inOut' });
    if (c.desk) {
      // ANIMATION: inner visuals parallax against the card frame (yPercent -8 -> 8).
      el.querySelectorAll<HTMLElement>('[data-par]').forEach((n) => {
        gsap.fromTo(n, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: n.parentElement as HTMLElement, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    }
    if (c.fine) {
      // ANIMATION: the Aa specimen tilts toward the cursor.
      const card = el.querySelector<HTMLElement>('[data-ab=creative]');
      const spec = el.querySelector<HTMLElement>('[data-spec]');
      if (card && spec) {
        const mv = (e: PointerEvent) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          gsap.to(spec, { rotateY: px * 24, rotateX: -py * 24, transformPerspective: 800, duration: 0.7, ease: 'power3.out', overwrite: 'auto' });
        };
        const lv = () => gsap.to(spec, { rotateX: 0, rotateY: 0, duration: 0.9, ease: 'power3.out' });
        card.addEventListener('pointermove', mv);
        card.addEventListener('pointerleave', lv);
        return () => { card.removeEventListener('pointermove', mv); card.removeEventListener('pointerleave', lv); };
      }
    }
  });

  return (
    <section ref={ref} id='about' data-theme='dark' aria-labelledby='ab-h' className='sf sf-section sf-dark'>
      <div aria-hidden className='sf-gridlines pointer-events-none absolute inset-0' />
      <div aria-hidden className='sf-blob -right-48 -top-48 bg-[#ff3d9a]' style={{ opacity: 0.22 }} />
      <div aria-hidden className='pointer-events-none absolute inset-x-0 top-0 h-28' style={{ background: 'linear-gradient(#fdf1ee, rgba(253,241,238,0))', opacity: 0.0 }} />
      <div className='sf-container'>
        <SectionHeader id='ab-h' label={aboutPreview.eyebrow} lines={lines} />

        <div data-ab='copy' className='mt-14 grid grid-cols-12 gap-x-6 gap-y-6 md:mt-20'>
          <div className='col-span-12 space-y-5 md:col-span-6 md:col-start-7'>
            <p className='text-[clamp(1.125rem,1.4vw,1.25rem)] leading-[1.55]'>{aboutPreview.paragraphs[0]}</p>
            <p className='text-[15px] leading-relaxed text-[color:var(--text-on-dark-muted)]'>{aboutPreview.paragraphs[1]}</p>
            <div className='pt-2'><SfTextLink href={aboutPreview.cta.href}>{aboutPreview.cta.label}</SfTextLink></div>
          </div>
        </div>

        <div data-ab='cards' className='mt-16 grid gap-6 md:mt-24 md:grid-cols-2'>
          <div data-ab='card'>
            <SfCard mode='scale' viewCursor className='relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/15'>
              <div data-ab='creative' className='absolute inset-0' style={{ background: 'linear-gradient(135deg, #ff3d9a 0%, #6b2fc0 100%)' }}>
                <div data-par className='absolute -inset-y-[10%] inset-x-0'>
                  <div aria-hidden className='sf-spin absolute left-[8%] top-[10%] h-[70%] w-[55%] rounded-[45%] bg-[#14081f]/40 blur-2xl' />
                  <div className='absolute left-1/2 top-[18%] -translate-x-1/2'>
                    <div className='sf-float'>
                      <div data-spec className='flex h-[clamp(9rem,15vw,13rem)] w-[clamp(7rem,12vw,10rem)] flex-col justify-between bg-[#fdf1ee] p-4 text-[#1a0d26] shadow-2xl'>
                        <span className='font-serif text-[clamp(3rem,6vw,5rem)] italic leading-none'>Aa</span>
                        <span className='text-[11px] font-medium uppercase tracking-[0.14em]'>Type · Colour · Form</span>
                      </div>
                    </div>
                  </div>
                  <div className='absolute bottom-[26%] right-[10%] flex'>{swatches.map((s) => <span key={s} className='h-7 w-7 border border-white/40 md:h-9 md:w-9' style={{ background: s }} />)}</div>
                </div>
                <div className='absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#14081f]/85 to-transparent p-6 pt-20 md:p-8 md:pt-24'>
                  <p className='text-[11px] font-medium uppercase tracking-[0.18em]'>{cr.role}</p>
                  <p className='mt-1 font-serif text-xl italic'>Web solutions, visual identity.</p>
                  <p className='mt-1 text-[13px] text-[color:var(--text-on-dark-muted)]'>{cr.note}</p>
                </div>
              </div>
            </SfCard>
          </div>

          <div data-ab='card'>
            <SfCard mode='scale' viewCursor className='relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/15 bg-[#1f0d33]'>
              <div data-ab='tech' className='sf-blueprint absolute inset-0'>
                <div data-par className='absolute -inset-y-[10%] inset-x-0'>
                  <svg viewBox='0 0 400 300' className='h-full w-full' fill='none' stroke='#f6ecff' aria-hidden>
                    <g strokeOpacity='0.6'>
                      <rect x='30' y='50' width='140' height='56' />
                      <rect x='230' y='50' width='140' height='56' />
                      <path data-draw pathLength={1} style={draw} d='M100 106 V148 H200 V190' />
                      <path data-draw pathLength={1} style={draw} d='M300 106 V148 H200' />
                    </g>
                    <rect data-sys x='130' y='190' width='140' height='56' stroke='#ff3d9a' strokeWidth='1.5' />
                    <g fill='#f6ecff' stroke='none' fontFamily='ui-monospace, monospace' fontSize='11' letterSpacing='1.2'>
                      <text x='44' y='83'>IMPLEMENTATION</text>
                      <text x='252' y='83'>INTEGRATION</text>
                      <text x='170' y='223' fill='#ff3d9a'>SYSTEMS</text>
                    </g>
                  </svg>
                </div>
                <div className='absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#14081f] to-transparent p-6 pt-20 md:p-8 md:pt-24'>
                  <p className='text-[11px] font-medium uppercase tracking-[0.18em]'>{te.role}</p>
                  <p className='mt-1 font-mono text-[14px] text-[color:var(--text-on-dark)]'>Implementation, systems.</p>
                  <p className='mt-1 text-[13px] text-[color:var(--text-on-dark-muted)]'>{te.note}</p>
                </div>
              </div>
            </SfCard>
          </div>
        </div>
      </div>
    </section>
  );
}
