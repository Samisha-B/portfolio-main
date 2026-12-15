import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { terms } from '@/lib/legalContent';

export const metadata: Metadata = {
  title: 'Terms',
  description: 'Terms for using the Sang Froid website, sending an enquiry and applying for the first-three-clients launch offer.',
};

export default function TermsPage() {
  return <LegalPage {...terms} />;
}
