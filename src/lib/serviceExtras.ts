// Extra copy for the service pages. Kept apart from siteContent.ts so the original text there is untouched.
// FAQ answers are 40-60 words, direct, and only restate scope already stated in siteContent.ts and the process copy.
// No prices, timelines or results are claimed. These are DRAFTS: read each answer before launch, because it states a policy.
import { SERVICES, type Faq, type Service } from './siteContent';

const extra: Record<string, Faq[]> = {
  'brand-identity': [
    { q: 'Do you publish fixed prices for brand identity?', a: 'No. Scope depends on what each business needs, so we agree it per project before work starts. Copywriting, photography, printing and ongoing support are included only if agreed in writing, which keeps the scope and the handover clear for both sides.' },
    { q: 'Which Instagram posts are included?', a: 'Three designed posts, made to be pinned as an introductory profile set: one on who the business is, one on what it offers, and one with proof, work or a clear reason to enquire. They arrive as exported files, ready to publish.' },
    { q: 'Who is a brand identity for?', a: 'It is for a business that needs a cohesive identity: a new business finding its look, or an established one whose brand feels inconsistent across touchpoints such as its website and social media. Scope is agreed per project before any work begins, so you know what you are getting.' },
    { q: 'What files do I receive at the end?', a: 'You receive exported files and a handover of the agreed brand assets: the logo and its approved variations, the colour palette and typography selection, the basic usage guidance, and the three designed Instagram posts. Anything beyond that, such as printing or copywriting, is included only if agreed in writing.' },
  ],
  'website-design-development': [
    { q: 'Does a website project include copywriting and hosting?', a: 'Content guidance is part of the project, but copywriting, photography, domain renewals, hosting subscriptions and paid plugins are separate unless agreed in writing. We confirm exactly what is included in the scope before any work begins, so there are no surprises later.' },
    { q: 'Can the website take bookings or sell products?', a: 'Yes, depending on scope. Functionality such as contact forms, booking, catalogues or e-commerce, and integrations such as email notifications, analytics or payment providers, is agreed during discovery and written into the project scope before design and development start.' },
    { q: 'What do you need from me before the website starts?', a: 'We begin with discovery and requirements gathering, so it helps to know your goals, your audience and what a visitor should do next. We guide the site structure and content, and we agree the scope before design starts. You do not need a finished plan to begin.' },
    { q: 'Is the website built to be found in search?', a: 'Basic technical SEO setup is part of every website project, alongside testing and deployment. Deeper search work, such as ongoing SEO, GEO and AEO optimisation, belongs to our Performance & Growth service, so the two can be scoped separately and added when you need them.' },
    { q: 'What happens at handover?', a: 'We deploy the site and provide a documented handover, so you stay in control of what was built. Domain renewals, hosting subscriptions and paid plugins are separate costs unless agreed. Ongoing updates and improvements can be arranged separately through our Studio Care work.' },
  ],
  'ai-automation': [
    { q: 'How do you decide which tasks are worth automating?', a: 'We start with discovery: mapping the workflow, how often it repeats and where time or enquiries are lost. Tasks that are repetitive, rule-based and frequent are usually the best candidates. We only recommend building what is worth building, and we agree the scope with you first.' },
    { q: 'What could business automation cover?', a: 'Typical areas include enquiry routing and lead capture, appointment reminders and booking-related workflows, scoped assistants for clearly defined use cases, and integrations between business tools. Each project starts with discovery so the workflow is understood before anything is built, tested and documented.' },
    { q: 'Will automation replace my team?', a: 'No. The aim is to reduce repetitive work and simplify operations, not to replace the people running the business. Automation handles clearly defined, repeatable steps, such as routing an enquiry or sending a reminder, while your team keeps control of everything that needs judgement or a personal touch.' },
    { q: 'Do you promise time savings?', a: 'We do not promise specific time savings in advance. After discovery we explain what we would build and how it would work, and we review the effect using measures such as efficiency, response time and time saved. The scope is agreed with you before anything is built.' },
    { q: 'What is a scoped AI assistant?', a: 'A scoped assistant handles one clearly defined task, such as answering first questions or routing an enquiry to the right person. We define what it should and should not do during discovery, test it before handover and document how it works, so its behaviour stays predictable.' },
  ],
  'performance-growth': [
    { q: 'What does Performance & Growth include?', a: 'It covers an audit of your Meta Ads account, website and search visibility, campaign strategy, Meta Ads creatives, targeting and setup, pixel and conversion tracking, conversion rate optimisation, and an SEO, GEO and AEO roadmap. Each project is scoped to the parts your business needs and reviewed against agreed measures.' },
    { q: 'What is conversion rate optimisation (CRO)?', a: 'CRO improves how many visitors take a useful action, such as sending an enquiry or booking. We review your website and the visitor journey, plan changes to structure and content, and track conversion rate and engagement, so improvements can be checked against the data rather than guessed.' },
    { q: 'What are SEO, GEO and AEO?', a: 'SEO helps search engines rank your pages. GEO and AEO help AI assistants and answer boxes find and quote your business, using clear structure, plain answers and consistent facts. We build a roadmap covering all three and track organic visibility alongside your other measures.' },
    { q: 'Do you guarantee results, rankings or return on ad spend?', a: 'No. Ad performance and search rankings depend on many factors outside any studio\u2019s control. We agree measures such as CTR, CPA, ROAS and conversion rate, report against them regularly and optimise based on what the data shows, but we do not promise specific outcomes.' },
    { q: 'Who pays for the ad spend?', a: 'Ad spend is paid directly to the advertising platform and is separate from our fees. We plan the campaigns and media mix with you, set up tracking so results can be measured, and agree the scope of our work before anything starts.' },
    { q: 'Can you improve the website and run the ads together?', a: 'Yes. Ads, website and search work best when planned together, because tracking, landing pages and conversion improvements depend on each other. We can combine Performance & Growth with a website project or add it to an existing site, with the scope agreed per project.' },
  ],
};

export const allFaqs = (s: Service): Faq[] => [...s.faqs, ...(extra[s.slug] ?? [])];

// Meta descriptions kept to about 150 characters so they are not cut off in search results.
export const metaDescriptions: Record<string, string> = {
  'brand-identity': 'Brand identity for small businesses: logo and variations, colours, typography, usage guidance and three pinned Instagram posts, ready to use.',
  'website-design-development': 'Custom, responsive website design and development for small businesses: structure, build, agreed features, basic SEO, testing and handover.',
  'ai-automation': 'AI and business automation for small businesses: enquiry routing, reminders, scoped AI assistants and tool integrations, built after discovery.',
  'performance-growth': 'Meta Ads, conversion rate optimisation and SEO, GEO and AEO for small businesses: audit, strategy, tracking and regular performance reviews.',
};

// Which concept tags demonstrate each service on the Related work row.
export const relatedTags: Record<string, string[]> = {
  'brand-identity': ['Branding'],
  'website-design-development': ['Websites', 'E-commerce'],
  'ai-automation': ['Automation'],
  'performance-growth': [],
};

// Concepts chosen by hand for a service (used when tags do not describe it well).
export const relatedSlugs: Record<string, string[]> = {
  'performance-growth': ['launchpad', 'fresh-nest'],
};

// The Execution group in processContent.ts that describes this service.
export const executionGroup: Record<string, string> = {
  'brand-identity': 'Brand Identity',
  'website-design-development': 'Websites',
  'ai-automation': 'AI Automation',
  'performance-growth': 'Meta Ads',
};

// The five process stages shown on each service page (stage labels from processContent.ts).
export const defaultSteps = ['Discovery', 'Strategy', 'Execution', 'QA & Launch', 'Studio Care'];
export const processSteps: Record<string, string[]> = {
  'performance-growth': ['Audit', 'Strategy', 'Execution', 'Performance', 'Studio Care'],
};

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);
