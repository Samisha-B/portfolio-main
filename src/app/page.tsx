import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import HeroScrollTransition from '@/components/HeroScrollTransition';
import ProcessEight from '@/components/ProcessEight';
import DepthGallery from '@/components/DepthGallery';
import Work from '@/components/Work';
import { ServicesRestyled } from '@/components/home/ServicesRestyled';
import { Problem } from '@/components/home/ProblemSection';
import { SfGlobals } from '@/components/sf/SfGlobals';
import { LaunchOffer } from '@/components/sf/LaunchOffer';
import { Approach } from '@/components/sf/Approach';
import { AboutSf } from '@/components/sf/AboutSf';
import { InsightsSf } from '@/components/sf/InsightsSf';
import { CtaSf } from '@/components/sf/CtaSf';
import { getSlots } from '@/lib/slotsData';

export const metadata: Metadata = { alternates: { canonical: '/' } };

// Slot status is read from the database and refreshed at most once a minute.
export const revalidate = 60;

export default async function Page() {
  const slots = await getSlots();
  return (
    <SiteShell>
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
