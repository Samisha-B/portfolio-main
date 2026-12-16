'use client';

import { useLayoutEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { applyHref, firstThree, howItWorksHref, offer, type Slot } from '@/lib/slotsContent';
import LiveSitePreview from '@/components/LiveSitePreview';

const num = (n: number) => String(n).padStart(2, '0');
const statusText = (s: string) =>
  s === 'available' ? 'Available' : s === 'booked' ? 'Booked' : s === 'in_progress' ? 'Booked · In progress' : 'Booked · Completed';

function Tag({ children, tone = 'solid' }: { children: React.ReactNode; tone?: 'solid' | 'line' }) {
  return (
    <span className={`inline-block px-3 py-1 text-[10px] uppercase tracking-[0.22em] ${tone === 'solid' ? 'bg-hot text-peach' : 'border border-hot/70 text-peach'}`}>{children}</span>
  );
}

const cardBase = 'ft-card group relative flex h-full flex-col border p-6 transition-[transform,border-color,background-color] duration-500 ease-out motion-safe:hover:-translate-y-1 md:p-8';

function ShowcaseCard({ s }: { s: Slot }) {
  const ready = Boolean(s.clientName);
  const live = ready && s.previewMode === 'live' && Boolean(s.siteUrl);
  return (
    <article className={`${cardBase} border-peach/25 bg-ink/35 hover:border-orchid/60`}>
      <div className='flex items-center justify-between gap-4'>
        <span className='font-serif text-3xl italic text-bloom'>{num(s.id)}</span>
        <Tag>Booked · Completed</Tag>
      </div>
      {live ? (
        <LiveSitePreview url={s.siteUrl} title={`${s.clientName} website, live preview`} />
      ) : (
        <div className='img-zoom mt-6 aspect-[16/10] overflow-hidden border border-peach/20 bg-ink/60'>
          {s.previewImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={s.previewImage} alt={`${s.clientName} website preview`} loading='lazy' className='h-full w-full object-cover' />
          ) : (
            <div className='flex h-full items-center justify-center p-4 text-center text-[11px] uppercase tracking-[0.2em] text-dusty'>Website preview to be added</div>
          )}
        </div>
      )}
      <p className='mt-6 text-[11px] uppercase tracking-[0.22em] text-dusty'>{s.category || 'Business category to be added'}</p>
      <h3 className='mt-2 font-display text-3xl font-light leading-tight tracking-tight md:text-4xl'>{s.clientName || 'Client name to be added'}</h3>
      <p className='mt-3 text-base text-peach/80'>{s.description || 'Project description to be added by the studio team.'}</p>
      {s.services.length > 0 && (
        <ul className='mt-5 flex flex-wrap gap-2'>
          {s.services.map((x) => <li key={x} className='border border-peach/25 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-peach/80'>{x}</li>)}
        </ul>
      )}
      {s.review.quote ? (
        <figure className='mt-6 border-l border-hot pl-4'>
          <blockquote className='font-serif text-lg italic text-peach/90'>{s.review.quote}</blockquote>
          {s.review.author && <figcaption className='mt-2 text-[11px] uppercase tracking-[0.2em] text-dusty'>{s.review.author}</figcaption>}
        </figure>
      ) : (
        <p className='mt-6 border-l border-peach/25 pl-4 text-sm text-dusty'>Client review to be added once approved.</p>
      )}
      <div className='mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-8'>
        {ready && s.siteUrl && (
          <a href={s.siteUrl} target='_blank' rel='noopener noreferrer' className='btn btn-accent'>
            Visit website
            <span aria-hidden className='arr'>↗</span>
          </a>
        )}
        {s.caseStudyHref && <Link href={s.caseStudyHref} className='link-u text-[11px] uppercase tracking-[0.22em]'>Read the story</Link>}
      </div>
    </article>
  );
}

function ProgressCard({ s }: { s: Slot }) {
  return (
    <article className={`${cardBase} border-peach/20 hover:border-orchid/50`}>
      <div className='flex items-center justify-between gap-4'>
        <span className='font-serif text-3xl italic text-bloom'>{num(s.id)}</span>
        <Tag>{firstThree.inProgress.label}</Tag>
      </div>
      <div aria-hidden className='mt-6 aspect-[4/3] border border-dashed border-peach/25 p-5'>
        <div className='h-1.5 w-2/3 bg-peach/20' />
        <div className='mt-3 h-1.5 w-1/2 bg-peach/10' />
        <div className='mt-8 h-16 border border-peach/15' />
      </div>
      <div aria-hidden className='mt-6 h-px w-full overflow-hidden bg-peach/15'>
        <div className='ft-bar h-px w-1/3 bg-hot' />
      </div>
      <p className='mt-6 font-serif text-xl italic text-peach/90'>{firstThree.inProgress.text}</p>
      <p className='mt-auto pt-6 text-sm text-dusty'>{firstThree.inProgress.hidden}</p>
    </article>
  );
}

function OpenCard({ s, last }: { s: Slot; last: boolean }) {
  return (
    <article className={`${cardBase} ft-open border-dashed border-hot/60 hover:border-hot`}>
      <div className='flex items-center justify-between gap-4'>
        <span className='font-serif text-3xl italic text-bloom'>{num(s.id)}</span>
        <Tag tone='line'>{last ? firstThree.available.label : 'Available'}</Tag>
      </div>
      <div aria-hidden className='mt-6 flex aspect-[4/3] items-center justify-center border border-dashed border-peach/20'>
        <span className='ft-plus font-serif text-6xl italic text-peach/30'>+</span>
      </div>
      <h3 className='mt-6 font-display text-3xl font-light leading-tight tracking-tight'>{firstThree.available.title}</h3>
      <p className='mt-3 text-base text-peach/80'>{firstThree.available.text}</p>
      <div className='mt-auto pt-8'>
        <Link href={applyHref} className='btn btn-accent'>
          {firstThree.available.cta}
          <span aria-hidden className='arr'>→</span>
        </Link>
      </div>
    </article>
  );
}

function TakenCard({ s }: { s: Slot }) {
  return (
    <article className={`${cardBase} border-peach/20`}>
      <div className='flex items-center justify-between gap-4'>
        <span className='font-serif text-3xl italic text-bloom'>{num(s.id)}</span>
        <Tag>{firstThree.taken.label}</Tag>
      </div>
      <h3 className='mt-10 font-display text-3xl font-light leading-tight tracking-tight'>{firstThree.taken.title}</h3>
      <p className='mt-3 text-base text-peach/80'>{firstThree.taken.text}</p>
    </article>
  );
}

// One combined section: launch offer + the three client slots. Motion uses transform/opacity only and is skipped for reduced-motion users.
export function FirstThree({ slots }: { slots: Slot[] }) {
  const root = useRef<HTMLElement>(null);
  const openSlots = slots.filter((s) => s.status === 'available');
  const availableCount = openSlots.length;
  const offerOpen = availableCount > 0;

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        const q = gsap.utils.toArray as (s: string) => HTMLElement[];

        gsap.from('[data-ft="intro"] > *', {
          y: 40, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12,
          scrollTrigger: { trigger: '[data-ft="intro"]', start: 'top 80%', once: true },
        });
        gsap.from('[data-ft="perk"]', {
          x: 40, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.14,
          scrollTrigger: { trigger: '[data-ft="perks"]', start: 'top 80%', once: true },
        });
        gsap.from('[data-ft="chip"]', {
          y: 14, opacity: 0, duration: 0.5, ease: 'power2.out', stagger: 0.08,
          scrollTrigger: { trigger: '[data-ft="perks"]', start: 'top 60%', once: true },
        });
        gsap.from('[data-ft="divider"]', {
          scaleX: 0, transformOrigin: 'left center', duration: 1.2, ease: 'power3.inOut',
          scrollTrigger: { trigger: '[data-ft="divider"]', start: 'top 85%', once: true },
        });
        gsap.from('[data-ft="head"] > *', {
          y: 40, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12,
          scrollTrigger: { trigger: '[data-ft="head"]', start: 'top 85%', once: true },
        });
        gsap.from('.ft-card', {
          y: 80, opacity: 0, rotate: 1.2, duration: 1, ease: 'power3.out', stagger: 0.18,
          scrollTrigger: { trigger: '[data-ft="cards"]', start: 'top 82%', once: true },
        });

        q('[data-speed]').forEach((n) => {
          const speed = parseFloat(n.dataset.speed || '0');
          gsap.to(n, {
            yPercent: speed * 100, ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
          });
        });
        q('[data-ft="cardwrap"]').forEach((n, i) => {
          gsap.fromTo(n, { y: 30 * (i % 2 ? -1 : 1) }, {
            y: 30 * (i % 2 ? 1 : -1), ease: 'none',
            scrollTrigger: { trigger: '[data-ft="cards"]', start: 'top bottom', end: 'bottom top', scrub: true },
          });
        });
        gsap.to('[data-ft="bigword"]', {
          xPercent: -8, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      }, el);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, [slots]);

  return (
    <section ref={root} id='offer' data-theme='dark' aria-labelledby='offer-heading' className='grain grad-plum relative overflow-hidden bg-deep px-6 py-24 text-peach md:px-16 md:py-36'>
      <div aria-hidden className='pointer-events-none absolute inset-0'>
        <div data-speed='-0.12' className='absolute -left-[10%] top-[5%] h-[55vw] w-[55vw] rounded-full opacity-60 blur-3xl' style={{ background: 'radial-gradient(closest-side, rgba(141,75,232,0.28), transparent)' }} />
        <div data-speed='0.1' className='absolute -right-[12%] bottom-[0%] h-[50vw] w-[50vw] rounded-full opacity-60 blur-3xl' style={{ background: 'radial-gradient(closest-side, rgba(240,45,145,0.16), transparent)' }} />
        <span data-ft='bigword' className='absolute left-[4%] top-[42%] select-none whitespace-nowrap font-serif text-[26vw] italic leading-none text-peach/[0.035]'>first three</span>
      </div>

      <div className='relative'>
        <div className='grid gap-12 md:grid-cols-12 md:gap-16'>
          <div data-ft='intro' className='md:col-span-7'>
            <p className='eyebrow'>{offer.eyebrow}</p>
            <h2 id='offer-heading' className='mt-5 font-display text-[11vw] font-light uppercase leading-[0.98] tracking-tightest md:text-[5.2vw]'>
              {offerOpen ? offer.headline : offer.closedHeadline}
            </h2>
            <p className='mt-6 max-w-xl text-lg text-peach/80'>{offerOpen ? offer.text : offer.closedText}</p>
            <div className='mt-9 flex flex-wrap items-center gap-x-8 gap-y-5'>
              {offerOpen ? (
                <>
                  <Link href={applyHref} className='btn btn-accent'>
                    {offer.cta}
                    <span aria-hidden className='arr'>→</span>
                  </Link>
                  <Link href={howItWorksHref} className='link-u text-[11px] uppercase tracking-[0.22em]'>{offer.secondary}</Link>
                </>
              ) : (
                <Link href={offer.closedHref} className='btn btn-accent'>
                  {offer.closedCta}
                  <span aria-hidden className='arr'>→</span>
                </Link>
              )}
            </div>
            <p className='mt-6 max-w-md text-sm text-peach/60'>{offer.note}</p>
          </div>

          <div data-ft='perks' className='md:col-span-5'>
            {offerOpen && (
              <ul className='border-t border-peach/20'>
                {offer.perks.map((p) => (
                  <li data-ft='perk' key={p.big} className='flex items-baseline gap-6 border-b border-peach/20 py-6'>
                    <span className='font-serif text-5xl italic leading-none text-bloom md:text-6xl'>{p.big}</span>
                    <span className='text-base text-peach/85'>{p.label}</span>
                  </li>
                ))}
                <li data-ft='perk' className='border-b border-peach/20 py-6'>
                  <p className='font-serif text-xl italic text-bloom'>{offer.womenLed.title}</p>
                  <p className='mt-2 text-sm text-peach/70'>{offer.womenLed.text}</p>
                </li>
              </ul>
            )}
            <p className='mt-6 text-[11px] uppercase tracking-[0.22em] text-peach/65'>
              {availableCount} of {slots.length} spots available
            </p>
            <ul className='mt-3 flex flex-wrap gap-2'>
              {slots.map((s) => (
                <li data-ft='chip' key={s.id} className='border border-peach/25 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-peach/80'>
                  {num(s.id)} · {statusText(s.status)}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div data-ft='divider' aria-hidden className='mt-20 h-px w-full bg-gradient-to-r from-hot/60 via-orchid/40 to-transparent md:mt-28' />

        <div id='first-three' data-ft='head' className='mt-16 md:mt-20'>
          <p className='eyebrow'>{firstThree.eyebrow}</p>
          <h3 className='mt-5 font-display text-[12vw] font-light uppercase leading-[0.95] tracking-tightest md:text-[5.6vw]'>{firstThree.heading}</h3>
          <p className='mt-5 max-w-xl font-serif text-xl italic text-bloom md:text-2xl'>{firstThree.sub}</p>
        </div>

        <div data-ft='cards' className='mt-12 grid gap-6 md:mt-16 md:grid-cols-3 md:gap-8'>
          {slots.map((s) => (
            <div data-ft='cardwrap' key={s.id} className='will-change-transform'>
              {s.status === 'completed' ? <ShowcaseCard s={s} />
                : s.status === 'in_progress' ? <ProgressCard s={s} />
                : s.status === 'available' ? <OpenCard s={s} last={openSlots.length === 1} />
                : <TakenCard s={s} />}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes ftbar{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}
        @keyframes ftglow{0%,100%{box-shadow:0 0 0 0 rgba(240,45,145,0)}50%{box-shadow:0 0 36px 0 rgba(240,45,145,.22)}}
        @keyframes ftplus{0%,100%{transform:scale(1)}50%{transform:scale(1.15)}}
        @media (prefers-reduced-motion: no-preference){
          .ft-bar{animation:ftbar 2.8s ease-in-out infinite}
          .ft-open{animation:ftglow 4s ease-in-out infinite}
          .ft-plus{display:inline-block;animation:ftplus 3s ease-in-out infinite}
        }
      `}</style>
    </section>
  );
}
