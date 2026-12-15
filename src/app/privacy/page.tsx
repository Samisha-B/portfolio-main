import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { privacy } from '@/lib/legalContent';

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'How Sang Froid collects, uses and protects the information you share when you enquire or apply.',
};

export default function PrivacyPage() {
  return <LegalPage {...privacy} />;
}
