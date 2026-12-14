import SiteShell from '@/components/SiteShell';
import HeroScrollTransition from '@/components/HeroScrollTransition';
import Approach from '@/components/Approach';
import DepthGallery from '@/components/DepthGallery';
import Work from '@/components/Work';
import { AboutPreview, FinalCta, InsightsPreview, Problem, ServicesOverview, Why } from '@/components/home/HomeSections';

export default function Page() {
  return (
    <SiteShell>
      <HeroScrollTransition />
      <Problem />
      <ServicesOverview />
      {/* Protected: keeps its original colours via .legacy-palette */}
      <div className='legacy-palette'>
        <DepthGallery />
        <Work />
      </div>
      <Approach />
      <Why />
      <AboutPreview />
      <InsightsPreview />
      <FinalCta />
    </SiteShell>
  );
}
