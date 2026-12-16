import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteShell from '@/components/SiteShell';
import JsonLd from '@/components/JsonLd';
import ServiceView from '@/components/services/ServiceView';
import { SERVICES } from '@/lib/siteContent';
import { allFaqs, metaDescriptions } from '@/lib/serviceExtras';
import { breadcrumbLd, faqLd, graph, pageMetadata, serviceLd } from '@/lib/seo';

// All three services have a page. Service schema is only added while a service is live.
export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = SERVICES.find((x) => x.slug === params.slug);
  if (!s) return {};
  return pageMetadata({
    title: s.live ? `${s.name} | Sang Froid` : `${s.name} (Coming Soon) | Sang Froid`,
    description: metaDescriptions[s.slug] ?? (s.live ? s.quick : s.short),
    path: `/services/${s.slug}`,
  });
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const s = SERVICES.find((x) => x.slug === params.slug);
  if (!s) notFound();
  const faqs = allFaqs(s);
  const path = `/services/${s.slug}`;
  const ld = graph(
    ...(s.live ? [serviceLd({ name: s.name, description: metaDescriptions[s.slug] ?? s.quick, path, serviceType: s.name })] : []),
    breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: s.name, path }]),
    faqLd(faqs),
  );
  return (
    <SiteShell>
      <JsonLd data={ld} />
      <ServiceView s={s} faqs={faqs} />
    </SiteShell>
  );
}
