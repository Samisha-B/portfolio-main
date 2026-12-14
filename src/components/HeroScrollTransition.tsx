'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Btn } from './Interactions';
import HeroFilm from './HeroFilm';
import { Words, reduced, whenReady } from './Reveal';
import { heroContent as c } from '@/lib/homeContent';

// Opening experience: cinematic video frame + oversized wordmark, then a pinned,
// scroll-SCRUBBED transformation into the next section. Native scrolling is never
// intercepted, so scrolling back reverses everything.
//
// Entrance tweens and scroll tweens always target different elements, so they never fight.
export default function HeroScrollTransition() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;
    if (!el || reduced()) return; // static composition for reduced motion
    const q = gsap.utils.selector(el);

    // ---- Entrance (after the intro loader) ----
    const letters = q('[data-hero-letter]');
    const fades = q('[data-hero-fade]');
    const frameIn = q('[data-hero-frame-in]');
    gsap.set(letters, { yPercent: 115 });
    gsap.set(fades, { opacity: 0, y: 22 });
    gsap.set(frameIn, { clipPath: 'inset(12% 9% 12% 9%)', scale: 1.12 });
    const intro: gsap.core.Animation[] = [];
    const off = whenReady(() => {
      intro.push(gsap.to(frameIn, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.7, ease: 'power3.inOut' }));
      intro.push(gsap.to(letters, { yPercent: 0, duration: 1.3, ease: 'power4.out', stagger: 0.05, delay: 0.25 }));
      intro.push(gsap.to(fades, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1, delay: 0.9 }));
    });

    // ---- Scroll-scrubbed transformation ----
    const mm = gsap.matchMedia();
    mm.add({ desktop: '(min-width: 768px)', mobile: '(max-width: 767px)' }, (mctx) => {
      const desktop = !!mctx.conditions?.desktop;
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: desktop ? '+=140%' : '+=70%', // shorter pin on mobile
          pin: true,
          scrub: desktop ? 0.7 : 0.4,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(q('[data-hero-frame]'), { scale: desktop ? 1.08 : 1.04, duration: 1 }, 0)
        .to(q('[data-hero-word]'), { yPercent: desktop ? -26 : -8, opacity: 0.12, duration: 0.85 }, 0)
        .to(q('[data-hero-eyebrow]'), { opacity: 0, duration: 0.3 }, 0)
        .to(q('[data-hero-cue]'), { opacity: 0, duration: 0.2 }, 0)
        .to(q('[data-hero-copy]'), { y: -48, opacity: 0, duration: 0.4 }, 0.32)
        .to(el, { backgroundColor: c.endBg, duration: 0.5 }, 0.5)
        .to(q('[data-hero-veil]'), { opacity: 0.62, duration: 0.5 }, 0.5)
        .fromTo(q('[data-hero-teaser]'), { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.26, stagger: 0.07, ease: 'power2.out' }, 0.6)
        .to({}, { duration: 0 }, 1);

      // Depth: the footage drifts slightly against the frame (desktop only).
      if (desktop) tl.fromTo(q('[data-hero-media]'), { yPercent: -4 }, { yPercent: 4, duration: 1 }, 0);
    });

    return () => {
      off();
      intro.forEach((t) => t.kill());
      mm.revert();
      gsap.set([...letters, ...fades, ...frameIn], { clearProps: 'all' });
    };
  }, []);

  return (
    <section
      id='top'
      ref={root}
      data-theme='dark'
      aria-label='Introduction'
      className='grain relative flex h-[100svh] min-h-[560px] flex-col overflow-hidden bg-sf-midnight px-6 pb-5 pt-24 text-sf-cream md:px-16 md:pb-7 md:pt-28'
    >
      <div
        aria-hidden
        className='pointer-events-none absolute inset-0'
        style={{ backgroundImage: 'radial-gradient(50% 45% at 85% 100%, rgba(141,75,232,0.22), transparent 70%), radial-gradient(35% 35% at 8% 0%, rgba(240,45,145,0.12), transparent 70%)' }}
      />

      <div data-hero-eyebrow className='relative z-10 shrink-0'>
        <p data-hero-fade className='eyebrow'>{c.eyebrow}</p>
      </div>

      <div data-hero-word aria-hidden className='relative z-0 -mb-[3vw] mt-2 shrink-0 select-none md:-mb-[3.6vw]'>
        <p className='whitespace-nowrap font-display text-[14.5vw] font-light uppercase leading-[0.8] tracking-tightest md:text-[13.5vw]'>
          {c.wordmark.split(' ').map((w, wi) => (
            <span key={wi} className='mr-[0.22em] inline-block'>
              {w.split('').map((ch, i) => (
                <span key={i} className='inline-block overflow-hidden align-bottom'>
                  <span data-hero-letter className='inline-block'>{ch}</span>
                </span>
              ))}
            </span>
          ))}
        </p>
      </div>

      <div className='relative z-10 min-h-0 flex-1'>
        <div data-hero-frame className='absolute inset-0 overflow-hidden rounded-[20px] border border-sf-cream/10 shadow-[0_40px_120px_-30px_rgba(141,75,232,0.45)] will-change-transform md:rounded-[28px]'>
          <div data-hero-frame-in className='absolute inset-0 will-change-transform'>
            <HeroFilm {...c.video} />
            <div aria-hidden className='absolute inset-0 bg-gradient-to-t from-sf-midnight/85 via-sf-midnight/20 to-sf-midnight/30' />
            <div aria-hidden data-hero-veil className='absolute inset-0 bg-sf-plum opacity-0' />
          </div>
        </div>

        <div data-hero-copy className='absolute inset-x-0 bottom-0 z-10 grid items-end gap-6 p-5 md:grid-cols-12 md:gap-10 md:p-10'>
          <Words as='h1' onScroll={false} delay={0.35} text={c.headline} className='font-display text-[10.5vw] font-light leading-[0.98] tracking-tightest md:col-span-7 md:text-[4.4vw]' />
          <div className='md:col-span-4 md:col-start-9'>
            <p data-hero-fade className='hidden text-base text-sf-cream/80 md:block [@media(max-height:760px)]:!hidden'>{c.support}</p>
            <div data-hero-fade className='flex flex-wrap items-center gap-x-8 gap-y-4 md:mt-8'>
              <Btn href={c.primaryCta.href} tone='dark'>{c.primaryCta.label}</Btn>
              <a href={c.secondaryCta.href} className='link-u text-[11px] uppercase tracking-[0.22em]'>{c.secondaryCta.label}</a>
            </div>
          </div>
        </div>
      </div>

      <div className='relative z-10 mt-4 flex shrink-0 items-end justify-between gap-6 md:mt-6'>
        <div data-hero-cue>
          <span data-hero-fade className='flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-sf-cream/60'>
            Scroll
            <span aria-hidden className='block h-10 w-px overflow-hidden bg-sf-cream/20'>
              <span className='scrollhint block h-full w-full bg-sf-pink' />
            </span>
          </span>
        </div>
        <ol className='flex flex-col items-end gap-1 text-[10px] uppercase tracking-[0.22em] md:flex-row md:gap-8 md:text-[11px]'>
          {c.pillars.map((p, i) => (
            <li key={p} data-hero-teaser className='flex items-baseline gap-3 text-sf-cream/85'>
              <span className='font-serif text-sm normal-case italic tracking-normal text-sf-pink'>0{i + 1}</span>
              {p}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
