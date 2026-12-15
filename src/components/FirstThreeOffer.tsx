import Link from 'next/link';
import { applyHref, howItWorksHref, offer, type Slot } from '@/lib/slotsContent';

const statusText = (s: string) =>
  s === 'available' ? 'Available' : s === 'booked' ? 'Booked' : s === 'in_progress' ? 'Booked · In progress' : 'Booked · Completed';

// Campaign banner on Lavender White. No countdowns and no invented urgency: availability comes from slot data only.
export function FirstThreeOffer({ slots }: { slots: Slot[] }) {
  const availableCount = slots.filter((s) => s.status === 'available').length;
  const offerOpen = availableCount > 0;
  return (
    <section id='offer' data-theme='light' aria-labelledby='offer-heading' className='paper relative overflow-hidden bg-peach px-6 py-24 text-ink md:px-16 md:py-32'>
      <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(40% 50% at 0% 0%, rgba(185,138,213,0.3), transparent 70%), radial-gradient(35% 45% at 100% 100%, rgba(213,139,170,0.2), transparent 70%)' }} />
      <div className='relative grid gap-12 md:grid-cols-12 md:gap-16'>
        <div className='md:col-span-7'>
          <p className='eyebrow !text-royal'>{offer.eyebrow}</p>
          <h2 id='offer-heading' className='mt-5 font-display text-[11vw] font-light uppercase leading-[0.98] tracking-tightest md:text-[5.2vw]'>
            {offerOpen ? offer.headline : offer.closedHeadline}
          </h2>
          <p className='mt-6 max-w-xl text-lg text-ink/75'>{offerOpen ? offer.text : offer.closedText}</p>

          <div className='mt-9 flex flex-wrap items-center gap-x-8 gap-y-5'>
            {offerOpen ? (
              <>
                <Link href={applyHref} className='btn btn-dark'>
                  {offer.cta}
                  <span aria-hidden className='arr'>→</span>
                </Link>
                <Link href={howItWorksHref} className='link-u text-[11px] uppercase tracking-[0.22em]'>{offer.secondary}</Link>
              </>
            ) : (
              <Link href={offer.closedHref} className='btn btn-dark'>
                {offer.closedCta}
                <span aria-hidden className='arr'>→</span>
              </Link>
            )}
          </div>
          <p className='mt-6 max-w-md text-sm text-ink/55'>{offer.note}</p>
        </div>

        <div className='md:col-span-5'>
          {offerOpen && (
            <ul className='border-t border-ink/15'>
              {offer.perks.map((p) => (
                <li key={p.big} className='flex items-baseline gap-6 border-b border-ink/15 py-6'>
                  <span className='font-serif text-5xl italic leading-none text-royal md:text-6xl'>{p.big}</span>
                  <span className='text-base text-ink/80'>{p.label}</span>
                </li>
              ))}
              <li className='border-b border-ink/15 py-6'>
                <p className='font-serif text-xl italic text-royal'>{offer.womenLed.title}</p>
                <p className='mt-2 text-sm text-ink/70'>{offer.womenLed.text}</p>
              </li>
            </ul>
          )}
          <p className='mt-6 text-[11px] uppercase tracking-[0.22em] text-ink/60'>
            {availableCount} of {slots.length} spots available
          </p>
          <ul className='mt-3 flex flex-wrap gap-2'>
            {slots.map((s) => (
              <li key={s.id} className='border border-ink/25 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-ink/75'>
                {String(s.id).padStart(2, '0')} · {statusText(s.status)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
