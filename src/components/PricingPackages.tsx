import { BtnLink, TextLink } from '@/components/ui';
import { FEATURED_PACKAGES, FIRST_THREE_DISCOUNT_PERCENT, findItem, formatINR } from '@/lib/pricingContent';

const DISCOUNTED = new Set(['brand-launch', 'website-launch', 'complete-digital-presence']);

// Featured packages. Launch prices show only while a first-three slot is still available.
export default function PricingPackages({ offerOpen }: { offerOpen: boolean }) {
  return (
    <section id='pricing' data-theme='dark' aria-labelledby='pricing-heading' className='bg-aubergine px-6 py-24 text-blush md:px-16 md:py-40'>
      <p className='eyebrow'>Packages and pricing</p>
      <h2 id='pricing-heading' className='mt-6 max-w-3xl font-display text-4xl font-light tracking-tightest md:text-[3.4vw]'>Clear starting prices, scoped to your business.</h2>
      <p className='mt-6 max-w-xl text-blush/65'>Every project is scoped before it starts. Final cost depends on pages, content readiness, integrations and third-party fees.</p>

      <ul className='mt-14 grid gap-px bg-blush/15 md:grid-cols-2 lg:grid-cols-3'>
        {FEATURED_PACKAGES.map((p) => {
          const item = p.itemId ? findItem(p.itemId) : undefined;
          if (!item) return null;
          const unit = item.cadence === 'monthly' ? '/month' : '';
          const onwards = item.from || p.id === 'smart-automation' ? ' onwards' : '';
          const regular = `${formatINR(item.paise)}${unit}${onwards}`;
          const launch = formatINR(Math.round((item.paise * (100 - FIRST_THREE_DISCOUNT_PERCENT)) / 100));
          const hasLaunchPrice = offerOpen && DISCOUNTED.has(p.id);
          return (
            <li key={p.id} className='bg-aubergine p-7 md:p-10'>
              {p.id === 'smart-automation' && <p className='mb-3 text-[10px] uppercase tracking-[0.22em] text-blossom'>Discovery-led</p>}
              <h3 className='font-display text-2xl font-light tracking-tightest'>{p.name}</h3>
              <p className='mt-4 text-sm text-blush/70'>{item.includes}</p>
              {p.note && <p className='mt-2 text-sm text-blush/55'>{p.note}</p>}
              <div className='mt-8'>
                {hasLaunchPrice ? (
                  <>
                    <p className='text-[11px] uppercase tracking-[0.22em] text-blossom'>First three clients</p>
                    <p className='mt-2 font-serif text-4xl italic leading-none text-blush'>
                      <span className='sr-only'>Launch price </span>{launch}
                    </p>
                    <p className='mt-2 text-sm text-blush/60'>
                      <span className='sr-only'>Regular price </span>
                      <s>{regular}</s>
                    </p>
                  </>
                ) : (
                  <>
                    <p className='text-[11px] uppercase tracking-[0.22em] text-blush/55'>Regular price</p>
                    <p className='mt-2 font-serif text-4xl italic leading-none text-blush'>{regular}</p>
                    {offerOpen && p.custom && <p className='mt-2 text-sm text-blossom'>Launch terms: {p.custom}</p>}
                  </>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <p className='mt-8 max-w-2xl text-sm text-blush/55'>
        {offerOpen ? 'Launch prices apply to eligible one-time project fees for the first three client slots. ' : ''}
        Monthly services have their terms agreed separately. GST is additional, where applicable.
      </p>
      <div className='mt-10 flex flex-wrap items-center gap-x-8 gap-y-4'>
        <BtnLink href='/services#price-list'>See the full price list</BtnLink>
        <TextLink href='/contact'>Start a project</TextLink>
      </div>
    </section>
  );
}
