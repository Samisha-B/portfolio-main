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
    { q: 'Is AI and business automation available now?', a: 'Not yet as a ready-to-buy service. We are preparing discovery-led automation work and will describe it fully once it is defined, tested and supportable. Join the waitlist and we will let you know when it opens, without any obligation to buy.' },
    { q: 'What could business automation cover?', a: 'The areas we are preparing include enquiry routing and lead capture, appointment reminders and booking-related workflows, scoped support assistants for clearly defined use cases, and integrations between business tools. Each project would start with discovery so the workflow is understood before anything is built.' },
  ],
};

export const allFaqs = (s: Service): Faq[] => [...s.faqs, ...(extra[s.slug] ?? [])];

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
