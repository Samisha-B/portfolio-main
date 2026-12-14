// Site-wide content: navigation, services, packages, projects and page copy.
// Update here; pages and components only render it. Projects here must match the concept
// cards shown in the protected gallery and carousel until real work replaces them.

export const NAV = [
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  n: string;
  name: string;
  live: boolean;
  status: string;
  short: string;
  quick: string;
  deliverables: string[];
  extrasTitle: string;
  extras: string[];
  fit: string;
  notes: string;
  faqs: Faq[];
};

export const SERVICES: Service[] = [
  {
    slug: 'brand-identity',
    n: '01',
    name: 'Brand Identity',
    live: true,
    status: 'Available',
    short: 'Building recognisable, cohesive and distinctive brands.',
    quick: 'A logo with approved variations, a colour palette, typography, basic usage guidance, three designed Instagram posts to pin to your profile, and exported files handed over ready to use.',
    deliverables: [
      'Logo design and approved logo variations',
      'Brand colour palette and typography selection',
      'Basic brand usage guidance',
      'Three designed Instagram posts, made to be pinned as an introductory profile set',
      'Exported files and handover of the agreed brand assets',
    ],
    extrasTitle: 'The three pinned posts',
    extras: ['Post 1: who the business is', 'Post 2: what it offers', 'Post 3: proof, work, or a clear reason to enquire'],
    fit: 'For a business that needs a cohesive identity: a new business finding its look, or an established one whose brand feels inconsistent across touchpoints.',
    notes: 'Scope is agreed per project. Copywriting, photography, printing and ongoing support are included only if agreed in writing.',
    faqs: [
      { q: 'What is included in a Sang Froid brand identity?', a: 'A logo with approved variations, a colour palette, typography, basic brand usage guidance, three designed Instagram posts for your profile, and exported files for everything agreed.' },
      { q: 'What is the difference between a logo and a brand identity?', a: 'A logo is one mark. A brand identity is the wider system around it: colours, typography, usage rules and how it appears on channels like Instagram, so the business looks consistent everywhere.' },
    ],
  },
  {
    slug: 'website-design-development',
    n: '02',
    name: 'Website Design & Development',
    live: true,
    status: 'Available',
    short: 'Creating purposeful digital experiences that help businesses communicate, build trust and convert visitors into customers.',
    quick: 'Discovery, site structure, content guidance, custom responsive design and build, agreed functionality such as forms, booking or catalogues, basic technical SEO, testing, deployment and handover.',
    deliverables: [
      'Discovery and requirements gathering',
      'Website structure, page planning and content guidance',
      'Custom design and responsive development',
      'Functionality such as contact forms, booking, catalogues or e-commerce, depending on scope',
      'Integrations such as email notifications, analytics or payment providers where agreed',
      'Basic technical SEO setup, testing, deployment and handover',
    ],
    extrasTitle: 'Common website types',
    extras: ['Service-business sites with enquiry or booking flows', 'Product catalogues and e-commerce', 'Portfolio and studio sites'],
    fit: 'For a business that needs a professional website that explains what it does and makes the next step obvious, rather than relying on DMs and social media alone.',
    notes: 'Functionality depends on project scope. Domain renewals, hosting subscriptions, paid plugins, copywriting and photography are separate unless agreed.',
    faqs: [
      { q: 'What does a Sang Froid website project include?', a: 'Discovery, site structure, content guidance, custom responsive design and development, agreed functionality, basic technical SEO, testing, deployment and a documented handover.' },
      { q: 'How much does a website cost?', a: 'We do not publish fixed prices because cost depends on the number of pages, content readiness, integrations and third-party fees. Tell us about your project and we will respond with a relevant next step.' },
    ],
  },
  {
    slug: 'ai-automation',
    n: '03',
    name: 'AI & Business Automation',
    live: false,
    status: 'In development',
    short: 'Intelligent systems and workflows that reduce repetitive work and simplify business operations. A future offering, in development.',
    quick: '',
    deliverables: [
      'Enquiry routing and lead capture',
      'Appointment reminders and booking-related workflows',
      'Scoped support assistants for clearly defined use cases',
      'Integrations between business tools',
    ],
    extrasTitle: '',
    extras: [],
    fit: '',
    notes: 'This is not yet a ready-to-buy service. We are preparing discovery-led automation work and will describe it fully once it is defined, tested and supportable.',
    faqs: [],
  },
];

export const PACKAGES = [
  { name: 'Brand Launch', fit: 'A business that needs a cohesive identity.', incl: 'Logo, colour and type system, basic guidelines, three pinned Instagram post designs.' },
  { name: 'Website Launch', fit: 'A business that needs a professional website.', incl: 'Discovery, design and development, responsive layouts, agreed forms or features, launch and handover.' },
  { name: 'Complete Digital Presence', fit: 'A business that wants identity and website work together.', incl: 'Brand Launch plus a scoped website project and relevant integrations.' },
  { name: 'Automation Project', fit: 'A business with a repeatable workflow to improve.', incl: 'Discovery-led scope, build, testing and documentation. A future offering.' },
];

export const PROJECT_NOTE = 'These are self-initiated concepts, not client projects. Real case studies will be added only with permission.';

export type Project = {
  slug: string;
  name: string;
  industry: string;
  services: string;
  tags: string[];
  label: string;
  desc: string;
  challenge: string;
  approach: string;
  delivered: string[];
  result: string;
};

const RESULT = 'A self-initiated concept. No client, launch or performance results are claimed.';

export const PROJECTS: Project[] = [
  {
    slug: 'bloom-studio', name: 'Bloom Studio', industry: 'Beauty & wellness', services: 'Brand identity, website', tags: ['Branding', 'Websites'], label: 'Concept',
    desc: 'A calm, editorial site concept for a skincare and wellness studio.',
    challenge: 'How can a wellness studio feel calm, premium and trustworthy online without becoming generic?',
    approach: 'Pair an editorial layout with a restrained identity so the services and the way to enquire are always clear.',
    delivered: ['Brand direction', 'Website design concept', 'Service and enquiry flow'], result: RESULT,
  },
  {
    slug: 'fresh-nest', name: 'Fresh Nest', industry: 'Home & cleaning services', services: 'Website, lead capture', tags: ['Websites'], label: 'Concept',
    desc: 'A booking-focused site concept for a home cleaning service.',
    challenge: 'Customers should not need to message the business just to learn what is offered and how to book.',
    approach: 'Put services, clear information and the booking step at the centre of the site.',
    delivered: ['Service pages', 'Lead capture and enquiry flow', 'Mobile-first layouts'], result: RESULT,
  },
  {
    slug: 'haven-estates', name: 'Haven Estates', industry: 'Real estate', services: 'Website, AI enquiry assistant', tags: ['Websites', 'Automation'], label: 'Concept',
    desc: 'A listings-led concept with an automated enquiry assistant.',
    challenge: 'Property enquiries arrive at all hours and many ask the same questions.',
    approach: 'Lead with the listings and explore how a scoped assistant could handle first questions and route enquiries.',
    delivered: ['Listings-led website concept', 'Enquiry assistant concept', 'Enquiry routing flow'], result: RESULT,
  },
  {
    slug: 'maison-atelier', name: 'Maison Atelier', industry: 'E-commerce', services: 'Storefront, brand kit', tags: ['E-commerce', 'Branding'], label: 'Concept',
    desc: 'A boutique storefront concept with a story-first product page.',
    challenge: 'How can a small boutique present products with the care of a physical store?',
    approach: 'Lead with the story and craft of each product, then make the shopping steps simple.',
    delivered: ['Brand kit', 'Storefront design concept', 'Story-first product page'], result: RESULT,
  },
  {
    slug: 'her-name-here', name: 'Her Name Here', industry: 'Personal brand', services: 'Portfolio website, identity', tags: ['Websites', 'Branding'], label: 'Concept',
    desc: 'A bold personal-brand portfolio concept for a creator or consultant.',
    challenge: 'A personal brand needs to be memorable and make the next step obvious.',
    approach: 'Use confident typography and a focused structure that puts the person and their work first.',
    delivered: ['Visual identity direction', 'Portfolio website concept', 'Enquiry route'], result: RESULT,
  },
  {
    slug: 'launchpad', name: 'Launchpad', industry: 'Startup', services: 'Landing page, automation', tags: ['Websites', 'Automation'], label: 'Concept',
    desc: 'A conversion-focused startup landing concept with workflow automation.',
    challenge: 'A young product has seconds to explain itself and capture interest.',
    approach: 'Keep one clear message and one action, and explore how follow-up workflows could be automated.',
    delivered: ['Landing page concept', 'Lead capture flow', 'Workflow automation concept'], result: RESULT,
  },
];

export const ABOUT = {
  intro: 'Sang Froid is a creative digital studio that brings design, development and automation together under one roof.',
  story: [
    'We help businesses build a stronger digital presence through thoughtful branding, purposeful websites and practical technology.',
    'A brand should be recognisable. A website should make it easier for customers to understand, trust and choose a business. Technology should reduce friction, not add complexity.',
  ],
  principles: [
    { t: 'Understand the business first', d: 'Every decision starts with the business, its customers and what is not working today.' },
    { t: 'Make purposeful decisions', d: 'Design and technology choices have a reason, and we explain it.' },
    { t: 'Communicate clearly', d: 'Clear scope, honest timelines and no jargon for its own sake.' },
    { t: 'Take responsibility for delivery', d: 'We finish what we start and hand over everything you need to stay in control.' },
  ],
  people: [
    { role: 'Creative direction', note: 'Introduction and photo coming soon.' },
    { role: 'Technology', note: 'Introduction and photo coming soon.' },
  ],
};

export const INSIGHT_TOPICS = [
  { topic: 'Branding', title: 'What a small business needs in a practical brand identity' },
  { topic: 'Websites', title: 'What pages should a service business website have?' },
  { topic: 'Bookings and e-commerce', title: 'What to consider before adding online booking' },
  { topic: 'Visibility', title: 'Why a website needs more than social media traffic' },
  { topic: 'Automation', title: 'Which business tasks are worth automating?' },
];
