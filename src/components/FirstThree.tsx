'use client';

import { useLayoutEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { applyHref, firstThree, howItWorksHref, offer, type Slot } from '@/lib/slotsContent';
import LiveSitePreview from '@/components/LiveSitePreview';

const num = (n: number) => String(n).padStart(2, '0');
const splitLines = (t: string) => t.split(/(?<=[.!?])\s+/);
const statusText = (s: string) =>
  s === 'available' ? 'Available' : s === 'booked' ? 'Booked' : s === 'in_progress' ? 'Booked · In progress' : 'Booked · Completed';

function Tag({ children, hot = false }: { children: React.ReactNode; hot?: boolean }) {
  return (
    <span className={`inline-block whitespace-nowrap px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] ${hot ? 'bg-hot text-peach' : 'border border-peach/35 text-peach/90'}`}>{children}</span>
  );
}

const shell = 'ft-tilt relative flex h-full min-h-0 flex-col overflow-hidden border bg-gradient-to-b from-peach/[0.08] to-peach/[0.02] p-5 transition-[border-color,background-color] duration-500 hover:from-peach/[0.11] md:p-6';
const frame = 'ft-frame relative mt-4 flex min-h-[150px] flex-1 items-center justify-center overflow-hidden border border-peach/15 bg-ink/45 md:min-h-[56px]';
const micro = 'text-[11px] uppercase tracking-[0.2em] text-peach/65';
const title = 'font-display font-light leading-[1.1] tracking-tight text-[clamp(1.45rem,2.9vh,1.625rem)]';
const desc = 'text-[15px] leading-snug text-peach/80';

function Head({ s, tag, hot }: { s: Slot; tag: string; hot?: boolean }) {
  return (
    <div className='flex items-center justify-between gap-3'>
      <span className='font-serif text-3xl italic leading-none text-bloom'>{num(s.id)}</span>
      <Tag hot={hot}>{tag}</Tag>
    </div>
  );
}

function Panel({ amp, children }: { amp: number; children: React.ReactNode }) {
  return (
    <div data-amp={amp} className='min-h-0 md:h-full'>
      <div className='ft-card h-full'>{children}</div>
    </div>
  );
}

function ShowcaseCard({ s }: { s: Slot }) {
  const ready = Boolean(s.clientName);
  const live = ready && s.previewMode === 'live' && Boolean(s.siteUrl);
  return (
    <article className={`${shell} border-peach/25 hover:border-orchid/70`}>
      <Head s={s} tag='Booked · Completed' />
      {live ? (
        <div className='ft-frame mt-4 min-h-[150px] flex-1 overflow-hidden md:min-h-[56px]'><LiveSitePreview url={s.siteUrl} title={`${s.clientName} website, live preview`} /></div>
      ) : (
        <div className={frame}>
          {s.previewImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={s.previewImage} alt={`${s.clientName} website preview`} loading='lazy' className='h-full w-full object-cover' />
          ) : (
            <span className={`${micro} p-3 text-center`}>Website preview to be added</span>
          )}
        </div>
      )}
      <p className={`${micro} mt-4`}>{s.category || 'Business category to be added'}</p>
      <h3 className={`${title} mt-1`}>{s.clientName || 'Client name to be added'}</h3>
      <p className={`${desc} mt-1.5 line-clamp-2`}>{s.description || 'Project description to be added by the studio team.'}</p>
      {s.services.length > 0 && (
        <ul className='mt-2 flex flex-wrap gap-1.5'>
          {s.services.map((x) => <li key={x} className='border border-peach/25 px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] text-peach/80'>{x}</li>)}
        </ul>
      )}
      {s.review.quote ? (
        <figure className='mt-3 border-l border-hot pl-3'>
          <blockquote className='line-clamp-2 font-serif text-[15px] italic text-peach/85'>{s.review.quote}</blockquote>
          {s.review.author && <figcaption className={`${micro} mt-1`}>{s.review.author}</figcaption>}
        </figure>
      ) : (
        <p className='mt-3 border-l border-peach/25 pl-3 text-xs text-peach/60'>Client review to be added once approved.</p>
      )}
      {(ready && s.siteUrl) || s.caseStudyHref ? (
        <div className='mt-3 flex flex-wrap items-center gap-x-5 gap-y-2'>
          {ready && s.siteUrl && <a href={s.siteUrl} target='_blank' rel='noopener noreferrer' className='link-u text-[11px] uppercase tracking-[0.2em]'>Visit website ↗</a>}
          {s.caseStudyHref && <Link href={s.caseStudyHref} className='link-u text-[11px] uppercase tracking-[0.2em]'>Read the story</Link>}
        </div>
      ) : null}
    </article>
  );
}

function ProgressCard({ s }: { s: Slot }) {
  return (
    <article className={`${shell} border-peach/25 hover:border-orchid/70`}>
      <Head s={s} tag={firstThree.inProgress.label} />
      <div aria-hidden className={`${frame} !items-stretch !justify-start flex-col p-4`}>
        <div className='h-1.5 w-2/3 bg-peach/20' />
        <div className='mt-2.5 h-1.5 w-1/2 bg-peach/10' />
        <div className='mt-4 w-full flex-1 border border-peach/10' />
        <div className='mt-3 h-px w-full overflow-hidden bg-peach/15'><div className='ft-bar h-px w-1/3 bg-hot' /></div>
      </div>
      <p className='mt-4 font-serif text-[clamp(1.05rem,2.1vh,1.2rem)] italic leading-snug text-peach/95'>{firstThree.inProgress.text}</p>
      <p className='mt-2 text-xs leading-snug text-peach/60'>{firstThree.inProgress.hidden}</p>
    </article>
  );
}

function OpenCard({ s, last }: { s: Slot; last: boolean }) {
  return (
    <article className={`${shell} ft-open border-hot/60 hover:border-hot`}>
      <span aria-hidden className='ft-spot pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500' />
      <span aria-hidden className='ft-sweep pointer-events-none absolute left-0 top-0 h-px w-1/3' />
      <span aria-hidden className='ft-sweep ft-sweep-b pointer-events-none absolute bottom-0 right-0 h-px w-1/3' />
      <div className='relative flex min-h-0 flex-1 flex-col'>
        <Head s={s} tag={last ? firstThree.available.label : 'Available'} hot />
        <div aria-hidden className={`${frame} border-dashed border-hot/40`}>
          <span className='ft-plus font-serif text-6xl italic leading-none text-peach/50'>+</span>
        </div>
        <h3 className={`${title} mt-4`}>{firstThree.available.title}</h3>
        <p className={`${desc} mt-1.5`}>{firstThree.available.text}</p>
        <div className='mt-3'>
          <Link href={applyHref} className='btn btn-accent ft-mag'>
            {firstThree.available.cta}
            <span aria-hidden className='arr'>→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

function TakenCard({ s }: { s: Slot }) {
  return (
    <article className={`${shell} border-peach/25`}>
      <Head s={s} tag={firstThree.taken.label} />
      <div className='flex-1' />
      <h3 className={title}>{firstThree.taken.title}</h3>
      <p className={`${desc} mt-1.5`}>{firstThree.taken.text}</p>
    </article>
  );
}

export function FirstThree({ slots }: { slots: Slot[] }) {
  const root = useRef<HTMLElement>(null);
  const openSlots = slots.filter((s) => s.status === 'available');
  const availableCount = openSlots.length;
  const offerOpen = availableCount > 0;
  const headline = offerOpen ? offer.headline : offer.closedHeadline;
  const amps = [6, 14, 22];

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    const ok = '(prefers-reduced-motion: no-preference)';

    mm.add(ok, () => {
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, scrollTrigger: { trigger: el, start: 'top 75%', once: true } });
        tl.from('[data-bgwrap]', { opacity: 0, duration: 1.8, ease: 'power2.inOut' }, 0)
          .from('[data-ft="eyebrow"]', { opacity: 0, y: 8, duration: 0.7 }, 0.15)
          .from('[data-hl]', { yPercent: 115, duration: 1.1, stagger: 0.14, ease: 'expo.out' }, 0.3)
          .from('[data-ft="para"]', { opacity: 0, y: 16, duration: 0.8 }, '-=0.6')
          .from('[data-ft="cta"]', { opacity: 0, y: 24, duration: 0.8, stagger: 0.1 }, '-=0.55')
          .from('[data-ft="note"]', { opacity: 0, duration: 0.8 }, '-=0.4')
          .from('[data-ft="panel"]', { opacity: 0, x: 24, duration: 0.9 }, 0.6)
          .from('[data-line]', { scaleX: 0, transformOrigin: 'left center', duration: 0.9, stagger: 0.18, ease: 'power2.inOut' }, 0.8)
          .from('[data-clip]', { yPercent: 110, duration: 0.95, stagger: 0.25, ease: 'expo.out' }, 1.0)
          .from('[data-ft="plabel"]', { opacity: 0, y: 8, duration: 0.6, stagger: 0.25 }, 1.2)
          .from('[data-ft="women"]', { opacity: 0, y: 12, duration: 0.8 }, 1.55)
          .from('[data-ft="avail"]', { opacity: 0, y: 10, duration: 0.7 }, 1.75)
          .from('[data-ft="divider"]', { scaleX: 0, transformOrigin: 'left center', duration: 1.1, ease: 'power2.inOut' }, 1.1)
          .from('[data-ft="head"] > *', { opacity: 0, y: 14, duration: 0.7, stagger: 0.1 }, 1.4)
          .from('.ft-card', { opacity: 0, y: 56, rotateX: -14, transformPerspective: 900, transformOrigin: '50% 100%', duration: 1.1, stagger: 0.16 }, 1.5);
      }, el);
      return () => ctx.revert();
    });

    mm.add(`(min-width: 768px) and ${ok}`, () => {
      const ctx = gsap.context(() => {
        const st = { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true };
        gsap.utils.toArray<HTMLElement>('[data-amp]').forEach((n) => {
          const a = parseFloat(n.dataset.amp || '0');
          gsap.fromTo(n, { y: a }, { y: -a, ease: 'none', scrollTrigger: st });
        });
        gsap.fromTo('[data-bg]', { yPercent: 6, opacity: 0.55 }, { yPercent: -6, opacity: 1, ease: 'none', scrollTrigger: st });
      }, el);
      return () => ctx.revert();
    });

    mm.add(`(min-width: 768px) and (hover: hover) and (pointer: fine) and ${ok}`, () => {
      const cleanups: Array<() => void> = [];
      el.querySelectorAll<HTMLElement>('.ft-card').forEach((card) => {
        const tilt = card.querySelector<HTMLElement>('.ft-tilt');
        const frameEl = card.querySelector<HTMLElement>('.ft-frame');
        const spot = card.querySelector<HTMLElement>('.ft-spot');
        if (!tilt) return;
        const move = (e: PointerEvent) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          gsap.to(tilt, { rotateY: px * 5, rotateX: -py * 5, transformPerspective: 900, duration: 0.6, ease: 'power3.out', overwrite: 'auto' });
          if (frameEl) gsap.to(frameEl, { x: px * 10, y: py * 8, duration: 0.6, ease: 'power3.out', overwrite: 'auto' });
          if (spot) {
            spot.style.setProperty('--mx', `${(px + 0.5) * 100}%`);
            spot.style.setProperty('--my', `${(py + 0.5) * 100}%`);
            spot.style.opacity = '1';
          }
        };
        const leave = () => {
          gsap.to(tilt, { rotateY: 0, rotateX: 0, duration: 0.8, ease: 'power3.out', overwrite: 'auto' });
          if (frameEl) gsap.to(frameEl, { x: 0, y: 0, duration: 0.8, ease: 'power3.out', overwrite: 'auto' });
          if (spot) spot.style.opacity = '0';
        };
        card.addEventListener('pointermove', move);
        card.addEventListener('pointerleave', leave);
        cleanups.push(() => { card.removeEventListener('pointermove', move); card.removeEventListener('pointerleave', leave); });
      });

      el.querySelectorAll<HTMLElement>('.ft-mag').forEach((b) => {
        const xTo = gsap.quickTo(b, 'x', { duration: 0.4, ease: 'power3.out' });
        const yTo = gsap.quickTo(b, 'y', { duration: 0.4, ease: 'power3.out' });
        const move = (e: PointerEvent) => {
          const r = b.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
          const dy = (e.clientY - (r.top + r.height / 2)) * 0.25;
          xTo(Math.max(-6, Math.min(6, dx)));
          yTo(Math.max(-4, Math.min(4, dy)));
        };
        const leave = () => { xTo(0); yTo(0); };
        b.addEventListener('pointermove', move);
        b.addEventListener('pointerleave', leave);
        cleanups.push(() => { b.removeEventListener('pointermove', move); b.removeEventListener('pointerleave', leave); });
      });
      return () => cleanups.forEach((f) => f());
    });

    return () => mm.revert();
  }, [slots]);

  return (
    <section ref={root} id='offer' data-theme='dark' aria-labelledby='offer-heading' className='grain relative overflow-hidden px-5 pb-14 pt-24 text-peach md:flex md:h-[100svh] md:min-h-[720px] md:flex-col md:px-14 md:pb-6 md:pt-[84px]' style={{ background: 'linear-gradient(160deg, #170B1D 0%, #35104F 60%, #3f1768 100%)' }}>
      <div data-bgwrap aria-hidden className='pointer-events-none absolute inset-0'>
        <div data-bg className='ft-drift absolute -inset-y-[8%] inset-x-0' style={{ backgroundImage: 'radial-gradient(50% 60% at 100% 10%, rgba(141,75,232,0.30), transparent 70%), radial-gradient(40% 50% at 0% 100%, rgba(240,45,145,0.08), transparent 70%)' }} />
      </div>

      <div className='relative flex min-h-0 flex-1 flex-col'>
        <div className='grid gap-10 md:grid-cols-[52fr_48fr] md:items-center md:gap-14'>
          <div data-amp='-6'>
            <p data-ft='eyebrow' className='eyebrow'>{offer.eyebrow}</p>
            <div data-amp='16'>
              <h2 id='offer-heading' className='mt-3 font-display font-light uppercase leading-[1.02] tracking-tightest text-[clamp(2.25rem,min(4vw,6.6vh),3.75rem)]'>
                {splitLines(headline).map((l) => (
                  <span key={l} className='block overflow-hidden pb-[0.05em]'><span data-hl className='block'>{l}</span></span>
                ))}
              </h2>
            </div>
            <p data-ft='para' className='mt-4 max-w-[36rem] text-base leading-relaxed text-peach/85'>{offerOpen ? offer.text : offer.closedText}</p>
            <div className='mt-5 flex flex-wrap items-center gap-x-8 gap-y-4'>
              {offerOpen ? (
                <>
                  <div data-ft='cta'><Link href={applyHref} className='btn btn-accent ft-mag'>{offer.cta}<span aria-hidden className='arr'>→</span></Link></div>
                  <div data-ft='cta'><Link href={howItWorksHref} className='link-u text-[12px] uppercase tracking-[0.22em]'>{offer.secondary}</Link></div>
                </>
              ) : (
                <div data-ft='cta'><Link href={offer.closedHref} className='btn btn-accent ft-mag'>{offer.closedCta}<span aria-hidden className='arr'>→</span></Link></div>
              )}
            </div>
            <p data-ft='note' className='mt-4 max-w-[34rem] text-xs leading-snug text-peach/65'>{offer.note}</p>
          </div>

          <div data-amp='8'>
            <div data-ft='panel' className='border border-peach/20 bg-peach/[0.04] p-5 backdrop-blur-sm md:p-6'>
              {offerOpen && (
                <>
                  <div className='grid grid-cols-2 gap-6'>
                    {offer.perks.map((p) => (
                      <div key={p.big}>
                        <span className='block overflow-hidden pb-1'>
                          <span data-clip className='block font-serif italic leading-none text-bloom text-[clamp(3rem,7.4vh,4.75rem)]'>{p.big}</span>
                        </span>
                        <p data-ft='plabel' className='mt-2 text-[15px] leading-snug text-peach/85'>{p.label}</p>
                      </div>
                    ))}
                  </div>
                  <div data-line className='my-4 h-px w-full bg-peach/25' />
                  <div data-ft='women'>
                    <p className='font-serif text-xl italic text-bloom'>{offer.womenLed.title}</p>
                    <p className='mt-1 text-[13px] leading-snug text-peach/70'>{offer.womenLed.text}</p>
                  </div>
                  <div data-line className='my-4 h-px w-full bg-peach/25' />
                </>
              )}
              <div data-ft='avail' className='flex flex-wrap items-center gap-x-4 gap-y-2'>
                <span className={micro}>{availableCount} of {slots.length} spots available</span>
                <span className='flex flex-wrap gap-2'>
                  {slots.map((s) => (
                    <span key={s.id} className={`border px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] ${s.status === 'available' ? 'border-hot/70 text-peach' : 'border-peach/25 text-peach/75'}`}>{num(s.id)} · {statusText(s.status)}</span>
                  ))}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div data-ft='divider' aria-hidden className='mt-6 h-px w-full bg-gradient-to-r from-hot/60 via-orchid/40 to-transparent md:mt-5' />

        <div id='first-three' data-ft='head' className='mt-5 flex flex-col gap-1 md:flex-row md:items-end md:justify-between md:gap-8'>
          <h3 className='font-display font-light uppercase leading-none tracking-tightest text-[clamp(1.9rem,min(3vw,4.8vh),2.75rem)]'>{firstThree.heading}</h3>
          <p className='font-serif text-lg italic text-bloom md:text-xl'>{firstThree.sub}</p>
        </div>

        <div className='mt-4 grid gap-5 md:min-h-0 md:flex-1 md:grid-cols-3 md:grid-rows-1 md:gap-6'>
          {slots.map((s, i) => (
            <Panel key={s.id} amp={amps[i % 3]}>
              {s.status === 'completed' ? <ShowcaseCard s={s} />
                : s.status === 'in_progress' ? <ProgressCard s={s} />
                : s.status === 'available' ? <OpenCard s={s} last={openSlots.length === 1} />
                : <TakenCard s={s} />}
            </Panel>
          ))}
        </div>
      </div>

      <style>{`
        #offer .arr{display:inline-block;transition:transform .35s cubic-bezier(.2,.7,.2,1)}
        #offer .ft-mag:hover .arr{transform:translateX(5px)}
        #offer .ft-spot{background:radial-gradient(260px circle at var(--mx,50%) var(--my,50%),rgba(240,45,145,.16),transparent 70%)}
        #offer .ft-sweep{background:linear-gradient(90deg,transparent,rgba(240,45,145,.95),transparent)}
        @keyframes ftbar{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}
        @keyframes ftsweep{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}
        @keyframes ftsweepb{0%{transform:translateX(100%)}100%{transform:translateX(-300%)}}
        @keyframes ftfloat{0%,100%{transform:translateY(-5px)}50%{transform:translateY(5px)}}
        @keyframes ftdrift{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(-1.5%,1%,0)}}
        @media (prefers-reduced-motion: no-preference){
          #offer .ft-bar{animation:ftbar 3s ease-in-out infinite}
          #offer .ft-sweep{animation:ftsweep 5s ease-in-out infinite}
          #offer .ft-sweep-b{animation:ftsweepb 5s ease-in-out infinite 2.5s}
          #offer .ft-plus{display:inline-block;animation:ftfloat 5s ease-in-out infinite}
          #offer .ft-drift{animation:ftdrift 14s ease-in-out infinite}
        }
      `}</style>
    </section>
  );
}
