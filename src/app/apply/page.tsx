import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import ApplicationForm from '@/components/apply/ApplicationForm';
import { offerOpen } from '@/lib/slotsContent';

export const metadata: Metadata = {
  title: 'Apply',
  description: 'Apply to work with Sang Froid. A guided questionnaire so we understand your business before we talk.',
};

export default function ApplyPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow='Apply'
        title={offerOpen ? 'Apply for the offer' : 'Apply to work with us'}
        intro='A guided questionnaire so we understand your business and project before we talk. Applying does not guarantee a place.'
      />
      <section data-theme='dark' className='bg-plum px-6 pb-24 text-blush md:px-16 md:pb-40'>
        <ApplicationForm offerOpen={offerOpen} />
      </section>
    </SiteShell>
  );
}
