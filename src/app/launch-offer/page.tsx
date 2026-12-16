import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import JsonLd from '@/components/JsonLd';
import { LaunchPage } from '@/components/launch/LaunchPage';
import { getSlots } from '@/lib/slotsData';
import { launchFaq } from '@/lib/launchContent';
import { abs, breadcrumbLd, faqLd, graph, pageMetadata, siteBase } from '@/lib/seo';

const title = 'Founding Offer: 50% Off Your First Project | Sang Froid';
const description = 'Three founding spots for selected businesses. See eligibility, terms and how to apply.';

export const metadata: Metadata = pageMetadata({ title, description, path: '/launch-offer' });

// Slot status is read from the database and refreshed at most once a minute.
export const revalidate = 60;

export default async function Page() {
  const slots = await getSlots();
  const left = slots.filter((s) => s.status === 'available').length;
  const ld = graph(
    { '@type': 'WebPage', '@id': `${abs('/launch-offer')}#webpage`, url: abs('/launch-offer'), name: title, description, isPartOf: { '@id': `${siteBase}/#website` } },
    {
      '@type': 'Offer',
      name: 'Sang Froid founding offer',
      description: 'Flat 50% off a first project and zero registration fee for the first three client slots. Applications are reviewed individually before a slot is assigned.',
      url: abs('/launch-offer'),
      availability: left > 0 ? 'https://schema.org/LimitedAvailability' : 'https://schema.org/SoldOut',
      inventoryLevel: { '@type': 'QuantitativeValue', value: left },
      offeredBy: { '@id': `${siteBase}/#organization` },
    },
    faqLd(launchFaq),
    breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Launch offer', path: '/launch-offer' }]),
  );
  return (
    <SiteShell>
      <JsonLd data={ld} />
      <LaunchPage slots={slots} />
    </SiteShell>
  );
}
