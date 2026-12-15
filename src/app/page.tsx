import SiteShell from '@/components/SiteShell';
import HeroScrollTransition from '@/components/HeroScrollTransition';
import ProcessEight from '@/components/ProcessEight';
import DepthGallery from '@/components/DepthGallery';
import Work from '@/components/Work';
import { FirstThreeOffer } from '@/components/FirstThreeOffer';
import { FirstThreeSlots } from '@/components/FirstThreeSlots';
import { AboutPreview, FinalCta, InsightsPreview, ServicesOverview, Why } from '@/components/home/HomeSections';
import { Problem } from '@/components/home/ProblemSection';

export default function Page() {
  return (
    <SiteShell>
      <HeroScrollTransition />
      <Problem />
      <ServicesOverview />
      <DepthGallery />
      <Work />
      <ProcessEight />
      <FirstThreeOffer />
      <FirstThreeSlots />
      <Why />
      <AboutPreview />
      <InsightsPreview />
      <FinalCta />
    </SiteShell>
  );
}
