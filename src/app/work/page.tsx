import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import JsonLd from '@/components/JsonLd';
import Work from '@/components/Work';
import WorkIndex from '@/components/WorkIndex';
import { PROJECTS } from '@/lib/siteContent';
import { breadcrumbLd, graph, itemListLd, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Selected Concept Work | Sang Froid',
  description: 'Six concept projects showing how we design brands, websites and enquiry flows.',
  path: '/work',
});

// The Work page opens with the scroll-to-rotate carousel, then the filterable list of concepts.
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
    </SiteShell>
  );
}
