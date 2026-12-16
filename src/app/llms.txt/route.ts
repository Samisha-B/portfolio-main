import { brand } from '@/brand.config';
import { processStages } from '@/lib/processContent';
import { PROJECTS, PROJECT_NOTE, SERVICES } from '@/lib/siteContent';

// A plain-text summary of the site for AI assistants. Built from the same content as the pages,
// so it can never describe something the site does not say.
export const dynamic = 'force-static';

export function GET() {
  const base = brand.siteUrl.replace(/\/$/, '');
  const live = SERVICES.filter((s) => s.live);
  const soon = SERVICES.filter((s) => !s.live);

  const lines = [
    '# Sang Froid Studio',
    '',
    `> ${brand.description}`,
    '',
    'Sang Froid Studio is a creative digital studio. It is not related to the French phrase of the same name.',
    '',
    '## Services',
    ...live.map((s) => `- [${s.name}](${base}/services/${s.slug}): ${s.short}`),
    ...soon.map((s) => `- [${s.name}](${base}/services/${s.slug}): ${s.status}. Not yet available to buy; a waitlist is open.`),
    '',
    '## How we work',
    ...processStages.map((s) => `- ${s.n} ${s.label}: ${s.title}${s.deliverable ? ` (deliverable: ${s.deliverable})` : ''}`),
    '',
    '## Pages',
    `- [Services](${base}/services): what we offer and what each service includes`,
    `- [Work](${base}/work): ${PROJECT_NOTE}`,
    `- [About](${base}/about): who we are and how we work`,
    `- [Founding offer](${base}/launch-offer): eligibility, terms and how to apply for our first client places`,
    `- [Start a project](${base}/contact): send an enquiry`,
    '',
    '## Concept projects (not client work)',
    ...PROJECTS.map((p) => `- [${p.name}](${base}/work/${p.slug}): ${p.desc}`),
    '',
    '## Notes',
    '- Pricing, scope and timelines are agreed per project; no fixed prices are published.',
    '- Work shown on the site is self-initiated concept work unless a page says otherwise.',
    '- Current offer availability is shown on the founding offer page.',
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
