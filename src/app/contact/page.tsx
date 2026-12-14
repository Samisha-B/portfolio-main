import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import EnquiryForm from '@/components/EnquiryForm';

export const metadata: Metadata = {
  title: 'Start a project',
  description: 'Tell Sang Froid about your project and we will suggest a relevant next step.',
};

export default function ContactPage() {
  return (
    <SiteShell>
      <div className='pt-16 md:pt-24' data-theme='light'>
        <EnquiryForm />
      </div>
    </SiteShell>
  );
}
