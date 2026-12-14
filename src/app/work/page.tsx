import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import WorkIndex from '@/components/WorkIndex';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected concept projects from Sang Froid across branding, websites, e-commerce and automation.',
};

export default function WorkPage() {
  return (
    <SiteShell>
      <PageHero eyebrow='Work' title='Selected work.' intro='A look at how we approach brands, websites and workflows. Filter by type, then open a project to see the thinking behind it.' />
      <WorkIndex />
    </SiteShell>
  );
}
