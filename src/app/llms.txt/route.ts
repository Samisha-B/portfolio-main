import { brand } from '@/brand.config';
import { PROJECT_NOTE, SERVICES } from '@/lib/siteContent';

// A plain-text summary of the site for AI assistants. Built from the same content as the pages,
// so it can never describe something the site does not say.
export const dynamic = 'force-static';

export function GET() {
  const base = brand.siteUrl.replace(/\/$/, '');
  const live = SERVICES.filter((s) => s.live);
  const soon = SERVICES.filter((s) => !s.live);

  const lines = [
    `# ${brand.name}`,
    '',
    `> ${brand.description}`,
    '',
    '## Services',
    ...live.map((s) => `- [${s.name}](${base}/services/${s.slug}): ${s.short}`),
    ...soon.map((s) => `- ${s.name}: ${s.status}. Not yet available to buy.`),
    '',
    '## Pages',
    `- [Services](${base}/services): what we offer and what each service includes`,
    `- [Work](${base}/work): ${PROJECT_NOTE}`,
    `- [About](${base}/about): who we are and how we work`,
    `- [Start a project](${base}/contact): send an enquiry`,
    `- [Apply for the launch offer](${base}/apply): application for our first three client places`,
    '',
    '## Notes',
    '- Pricing, scope and timelines are agreed per project.',
    '- Work shown on the site is self-initiated concept work unless a page says otherwise.',
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
