import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import JsonLd from '@/components/JsonLd';
import Work from '@/components/Work';
import WorkIndex from '@/components/WorkIndex';
import { Fade } from '@/components/Reveal';
import { SfButton, SfTextLink } from '@/components/sf/Button';
import { PROJECTS } from '@/lib/siteContent';
import { breadcrumbLd, graph, itemListLd, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Selected Concept Work | Sang Froid',
  description: 'Six concept projects showing how we design brands, websites and enquiry flows.',
  path: '/work',
});

// The Work page opens with the scroll-to-rotate carousel, then the filterable concept grid, then a closing call to action.
const ld = graph(
  itemListLd(PROJECTS.map((p) => ({ name: `${p.name} (concept project)`, description: p.desc, path: `/work/${p.slug}` }))),
  breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Work', path: '/work' }]),
);

export default function WorkPage() {
  return (
    <SiteShell>
      <JsonLd data={ld} />
      <h1 className='sr-only'>Selected concept work</h1>
      <Work />
      <WorkIndex />
      <section data-theme='dark' className='sf sf-dark relative overflow-hidden' style={{ paddingBlock: 'clamp(72px,9vw,128px)', background: 'linear-gradient(160deg, var(--ink-800), var(--color-royal))' }}>
        <div className='sf-container grid gap-8 md:grid-cols-12 md:items-center'>
          <div className='md:col-span-7'>
            <h2 className='font-display text-[clamp(2rem,4.4vw,3.75rem)] font-light leading-[1] tracking-[-0.03em]'>Have a project in mind? <span className='font-serif italic text-hot'>Let&rsquo;s talk.</span></h2>
            <Fade>
              <p className='mt-5 max-w-[48ch] text-[color:var(--text-on-dark-muted)]'>These concepts show how we think. Tell us about your business and we will suggest a relevant next step.</p>
            </Fade>
          </div>
          <div className='flex flex-wrap items-center gap-6 md:col-span-4 md:col-start-9'>
            <SfButton href='/contact'>Start a project</SfButton>
            <SfTextLink href='/services'>Our services</SfTextLink>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
