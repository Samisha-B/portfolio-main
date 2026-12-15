import { CATALOG, CATEGORIES, formatINR } from '@/lib/pricingContent';
import { COMMERCIAL_TERMS } from '@/lib/commercialTerms';

export default function PriceCatalog({ offerOpen }: { offerOpen: boolean }) {
  const terms = COMMERCIAL_TERMS.filter((t) => offerOpen || !t.startsWith('The first-three-client offer'));
  return (
    <section id='price-list' data-theme='dark' aria-labelledby='price-list-heading' className='bg-plum px-6 py-24 text-blush md:px-16 md:py-40'>
      <p className='eyebrow'>Full price list</p>
      <h2 id='price-list-heading' className='mt-6 max-w-3xl font-display text-4xl font-light tracking-tightest md:text-[3.4vw]'>Every service, itemised.</h2>
      <p className='mt-6 max-w-xl text-blush/65'>Prices marked "onwards" are starting prices. The agreed price depends on scope and is confirmed before work begins.</p>

      {CATEGORIES.map((cat) => {
        const rows = CATALOG.filter((x) => x.category === cat.id);
        return (
          <div key={cat.id} className='mt-16'>
            <h3 className='font-display text-2xl font-light tracking-tightest md:text-3xl'>{cat.title}</h3>
            {cat.note && <p className='mt-3 max-w-2xl text-sm text-blush/60'>{cat.note}</p>}
            <div className='mt-6 overflow-x-auto'>
              <table className='w-full min-w-[640px] text-left text-sm'>
                <caption className='sr-only'>{cat.title} prices</caption>
                <thead>
                  <tr className='border-b border-blush/25 text-[11px] uppercase tracking-[0.22em] text-blush/60'>
                    <th scope='col' className='py-3 pr-6 font-normal'>Service</th>
                    <th scope='col' className='py-3 pr-6 font-normal'>What is included</th>
                    <th scope='col' className='py-3 text-right font-normal'>Price</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id} className='border-b border-blush/15 align-top'>
                      <th scope='row' className='py-4 pr-6 font-normal text-blush'>{r.name}</th>
                      <td className='py-4 pr-6 text-blush/70'>{r.includes}</td>
                      <td className='whitespace-nowrap py-4 text-right text-blush'>
                        {r.custom ? 'Custom quote' : `${formatINR(r.paise)}${r.cadence === 'monthly' ? '/month' : ''}${r.from ? ' onwards' : ''}`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}

      <div className='mt-20 border-t border-blush/20 pt-10'>
        <h3 className='font-display text-2xl font-light tracking-tightest'>Commercial terms</h3>
        <ul className='mt-6 max-w-2xl text-sm text-blush/75'>
          {terms.map((t) => <li key={t} className='border-t border-blush/15 py-3'>{t}</li>)}
        </ul>
      </div>
    </section>
  );
}
