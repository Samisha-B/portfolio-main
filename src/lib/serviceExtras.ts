// Extra copy for the service pages. Kept apart from siteContent.ts so the original text there is untouched.
// FAQ answers are 40-60 words, direct, and only restate scope already stated in siteContent.ts. No prices, timelines or results are claimed.
import { SERVICES, type Faq, type Service } from './siteContent';

const extra: Record<string, Faq[]> = {
  'brand-identity': [
    { q: 'Do you publish fixed prices for brand identity?', a: 'No. Scope depends on what each business needs, so we agree it per project before work starts. Copywriting, photography, printing and ongoing support are included only if agreed in writing, which keeps the scope and the handover clear for both sides.' },
    { q: 'Which Instagram posts are included?', a: 'Three designed posts, made to be pinned as an introductory profile set: one on who the business is, one on what it offers, and one with proof, work or a clear reason to enquire. They arrive as exported files, ready to publish.' },
  ],
  'website-design-development': [
    { q: 'Does a website project include copywriting and hosting?', a: 'Content guidance is part of the project, but copywriting, photography, domain renewals, hosting subscriptions and paid plugins are separate unless agreed in writing. We confirm exactly what is included in the scope before any work begins, so there are no surprises later.' },
    { q: 'Can the website take bookings or sell products?', a: 'Yes, depending on scope. Functionality such as contact forms, booking, catalogues or e-commerce, and integrations such as email notifications, analytics or payment providers, is agreed during discovery and written into the project scope before design and development start.' },
  ],
  'ai-automation': [
    { q: 'How do you decide which tasks are worth automating?', a: 'We start with discovery: mapping the workflow, how often it repeats and where time or enquiries are lost. Tasks that are repetitive, rule-based and frequent are usually the best candidates. We only recommend building what is worth building, and we agree the scope with you first.' },
    { q: 'What could business automation cover?', a: 'Typical areas include enquiry routing and lead capture, appointment reminders and booking-related workflows, scoped assistants for clearly defined use cases, and integrations between business tools. Each project starts with discovery so the workflow is understood before anything is built, tested and documented.' },
  ],
};

export const allFaqs = (s: Service): Faq[] => [...s.faqs, ...(extra[s.slug] ?? [])];

// Meta descriptions kept to about 150 characters so they are not cut off in search results.
export const metaDescriptions: Record<string, string> = {
  'brand-identity': 'Brand identity for small businesses: logo and variations, colours, typography, usage guidance and three pinned Instagram posts, ready to use.',
  'website-design-development': 'Custom, responsive website design and development for small businesses: structure, build, agreed features, basic SEO, testing and handover.',
  'ai-automation': 'AI and business automation for small businesses: enquiry routing, reminders, scoped AI assistants and tool integrations, built after discovery.',
};

// Which concept tags demonstrate each service on the Related work row.
export const relatedTags: Record<string, string[]> = {
  'brand-identity': ['Branding'],
  'website-design-development': ['Websites', 'E-commerce'],
  'ai-automation': ['Automation'],
};

// The Execution group in processContent.ts that describes this service.
export const executionGroup: Record<string, string> = {
  'brand-identity': 'Brand Identity',
  'website-design-development': 'Websites',
  'ai-automation': 'AI Automation',
};

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);
