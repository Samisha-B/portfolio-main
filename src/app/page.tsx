import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import HeroScrollTransition from '@/components/HeroScrollTransition';
import ProcessEight from '@/components/ProcessEight';
import DepthGallery from '@/components/DepthGallery';
import Work from '@/components/Work';
import { FirstThree } from '@/components/FirstThree';
import { ServicesOverview } from '@/components/home/HomeSections';
import { AboutStudio, ChapterCta, JournalSection, Manifesto } from '@/components/home/Studio';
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
      <FirstThree slots={slots} />
      <Manifesto />
      <AboutStudio />
      <JournalSection />
      <ChapterCta />
    </SiteShell>
  );
}
