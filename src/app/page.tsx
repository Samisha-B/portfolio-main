import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import HeroScrollTransition from '@/components/HeroScrollTransition';
import ProcessEight from '@/components/ProcessEight';
import DepthGallery from '@/components/DepthGallery';
import Work from '@/components/Work';
import { FirstThreeOffer } from '@/components/FirstThreeOffer';
import { FirstThreeSlots } from '@/components/FirstThreeSlots';
import { AboutPreview, FinalCta, InsightsPreview, ServicesOverview, Why } from '@/components/home/HomeSections';
import { Problem } from '@/components/home/ProblemSection';
import { getSlots } from '@/lib/slotsData';

export const metadata: Metadata = { alternates: { canonical: '/' } };

// Slot status is read from the database and refreshed at most once a minute.
export const revalidate = 60;

export default async function Page() {
  const slots = await getSlots();
  return (
    <SiteShell>
      <HeroScrollTransition />
      <Problem />
      <ServicesOverview />
      <DepthGallery />
      <Work />
      <ProcessEight />
      <FirstThreeOffer slots={slots} />
      <FirstThreeSlots slots={slots} />
      <Why />
      <AboutPreview />
      <InsightsPreview />
      <FinalCta />
    </SiteShell>
  );
}
