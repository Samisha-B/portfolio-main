import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import HeroScrollTransition from '@/components/HeroScrollTransition';
import ProcessEight from '@/components/ProcessEight';
import DepthGallery from '@/components/DepthGallery';
import Work from '@/components/Work';
import JsonLd from '@/components/JsonLd';
import { ServicesRestyled } from '@/components/home/ServicesRestyled';
import { Problem } from '@/components/home/ProblemSection';
import { SfGlobals } from '@/components/sf/SfGlobals';
import { LaunchOffer } from '@/components/sf/LaunchOffer';
import { Approach } from '@/components/sf/Approach';
import { AboutSf } from '@/components/sf/AboutSf';
import { InsightsSf } from '@/components/sf/InsightsSf';
import { CtaSf } from '@/components/sf/CtaSf';
import { getSlots } from '@/lib/slotsData';
import { SERVICES } from '@/lib/siteContent';
import { abs, graph, itemListLd, pageMetadata, siteBase } from '@/lib/seo';

const title = 'Sang Froid | Websites, Branding & Automation Studio';
const description = 'Creative digital studio for brand identity, website design and business automation. See our work and start a project.';

export const metadata: Metadata = pageMetadata({ title, description, path: '/' });

// WebPage + ItemList of the three services (the Organization and WebSite nodes live in the root layout).
const homeLd = graph(
  { '@type': 'WebPage', '@id': `${abs('/')}#webpage`, url: abs('/'), name: title, description, isPartOf: { '@id': `${siteBase}/#website` }, about: { '@id': `${siteBase}/#organization` } },
  itemListLd(SERVICES.map((s) => ({ name: s.name, description: s.short, path: s.live ? `/services/${s.slug}` : '/services#ai-automation' }))),
);

// Slot status is read from the database and refreshed at most once a minute.
export const revalidate = 60;

export default async function Page() {
  const slots = await getSlots();
  return (
    <SiteShell>
      <JsonLd data={homeLd} />
      <SfGlobals />
      <HeroScrollTransition />
      <Problem />
      <ServicesRestyled />
      <DepthGallery />
      <Work />
      <ProcessEight />
      <LaunchOffer slots={slots} />
      <Approach />
      <AboutSf />
      <InsightsSf />
      <CtaSf />
    </SiteShell>
  );
}
