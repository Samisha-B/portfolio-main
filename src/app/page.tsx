import SiteShell from '@/components/SiteShell';
import HeroScrollTransition from '@/components/HeroScrollTransition';
import Approach from '@/components/Approach';
import DepthGallery from '@/components/DepthGallery';
import Work from '@/components/Work';
import { AboutPreview, FinalCta, InsightsPreview, Intro, Problem, ServicesOverview, Why } from '@/components/home/HomeSections';

export default function Page() {
  return (
    <SiteShell>
      <HeroScrollTransition />
      <Intro />
      <Problem />
      <ServicesOverview />
      <DepthGallery />
      <Work />
      <Approach />
      <Why />
      <AboutPreview />
      <InsightsPreview />
      <FinalCta />
    </SiteShell>
  );
}
