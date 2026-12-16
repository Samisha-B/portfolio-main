import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import HeroScrollTransition from '@/components/HeroScrollTransition';
import ProcessSection from '@/components/process/ProcessSection';
import DepthGallery from '@/components/DepthGallery';
import { WorkDoorway } from '@/components/work/WorkDoorway';
import JsonLd from '@/components/JsonLd';
import OfferRibbon from '@/components/offer/OfferRibbon';
import { ServicesPanels } from '@/components/home/ServicesPanels';
import { Problem } from '@/components/home/ProblemSection';
import { SfGlobals } from '@/components/sf/SfGlobals';
import { Approach } from '@/components/sf/Approach';
import { AboutSf } from '@/components/sf/AboutSf';
import { InsightsSf } from '@/components/sf/InsightsSf';
import { CtaSf } from '@/components/sf/CtaSf';
import { getSlots } from '@/lib/slotsData';
import { SERVICES } from '@/lib/siteContent';
import { processStages } from '@/lib/processContent';
import { abs, graph, itemListLd, pageMetadata, siteBase } from '@/lib/seo';

const title = 'Sang Froid | Websites, Branding & Automation Studio';
const description = 'Creative digital studio for brand identity, website design and business automation. See our work and start a project.';

export const metadata: Metadata = pageMetadata({ title, description, path: '/' });

// WebPage + ItemList of the three services + HowTo for the process (Organization and WebSite nodes live in the root layout).
const homeLd = graph(
  { '@type': 'WebPage', '@id': `${abs('/')}#webpage`, url: abs('/'), name: title, description, isPartOf: { '@id': `${siteBase}/#website` }, about: { '@id': `${siteBase}/#organization` } },
  itemListLd(SERVICES.map((s) => ({ name: s.name, description: s.short, path: s.live ? `/services/${s.slug}` : '/services#ai-automation' }))),
  {
    '@type': 'HowTo',
    name: 'How Sang Froid works: our process',
    step: processStages.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: `${s.label}: ${s.title}`,
      text: (s.items ?? s.groups?.map((g) => `${g.label}: ${g.text}`) ?? []).join('; '),
    })),
  },
);

// Slot status is read from the database and refreshed at most once a minute.
export const revalidate = 60;

// The full offer lives on /launch-offer. The carousel now lives on /work, reached through the Welcome-in doorway.
export default async function Page() {
  const slots = await getSlots();
  const left = slots.filter((s) => s.status === 'available').length;
  return (
    <SiteShell>
      <JsonLd data={homeLd} />
      <SfGlobals />
      <HeroScrollTransition />
      <Problem />
      <ServicesPanels />
      <DepthGallery />
      <WorkDoorway />
      <ProcessSection />
      <OfferRibbon left={left} />
      <Approach />
      <AboutSf />
      <InsightsSf />
      <CtaSf />
    </SiteShell>
  );
}
