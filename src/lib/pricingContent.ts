// Price list and commercial terms. Edit here; pages only render it.
// Money is stored in paise (1 rupee = 100 paise) so that amounts like 12,499.50 stay exact.
// This file is safe to show publicly. Nothing about the women-led benefit lives here.

export type Cadence = 'one_time' | 'monthly';
export type CategoryId = 'brand' | 'website' | 'complete' | 'meta' | 'seo' | 'ai' | 'cro' | 'care';

export type PriceItem = {
  id: string;
  category: CategoryId;
  name: string;
  includes: string;
  paise: number; // 0 for custom-quote items
  cadence: Cadence;
  from?: boolean; // "onwards": the agreed price can differ from the starting price
  custom?: boolean; // "custom quote": the price is agreed per project
};

const r = (rupees: number) => Math.round(rupees * 100);
const item = (id: string, category: CategoryId, name: string, includes: string, rupees: number, o: Partial<PriceItem> = {}): PriceItem => ({
  id, category, name, includes, paise: r(rupees), cadence: 'one_time', ...o,
});
const monthly = { cadence: 'monthly' as const };
const from = { from: true };

export const CATEGORIES: { id: CategoryId; title: string; note?: string }[] = [
  { id: 'brand', title: 'Brand identity and design' },
  { id: 'website', title: 'Website design and development' },
  { id: 'complete', title: 'Complete digital presence', note: 'The combined package is a suggested bundle price with a defined project scope.' },
  { id: 'meta', title: 'Meta Ads and digital marketing', note: 'Meta advertising budget is not included in the Sang Froid management fee.' },
  { id: 'seo', title: 'SEO, GEO and AEO: search visibility', note: 'We do not guarantee rankings or recommendations by AI platforms.' },
  { id: 'ai', title: 'AI and business automation', note: 'Discovery-led and subject to delivery readiness. Software subscriptions, API usage and WhatsApp platform charges are separate. Prices depend on workflow complexity, integrations and third-party services.' },
  { id: 'cro', title: 'CRO and website performance' },
  { id: 'care', title: 'Studio care and ongoing support', note: 'The number of updates, support hours and included tasks are agreed in each maintenance contract.' },
];

export const CATALOG: PriceItem[] = [
  // Brand identity and design
  item('brand-launch', 'brand', 'Brand Launch package', 'Logo and variations, brand colour palette, typography system, basic brand guidelines, three Instagram pinned post designs and final brand asset handover.', 8000),
  item('logo-design', 'brand', 'Logo design', 'Primary logo and basic variations', 4000),
  item('logo-redesign', 'brand', 'Logo redesign', 'Refresh of an existing logo', 3500),
  item('brand-colour-palette', 'brand', 'Brand colour palette', 'Primary, secondary and accent colours', 1500),
  item('typography-system', 'brand', 'Typography system', 'Font selection and hierarchy', 1500),
  item('brand-guidelines', 'brand', 'Brand guidelines', 'Logo usage, colours, typography and basic rules', 3000),
  item('social-media-templates', 'brand', 'Social media templates', 'Editable branded post templates', 3000),
  item('instagram-pinned-posts', 'brand', 'Instagram pinned posts', 'Three introductory branded posts', 2500),
  item('additional-social-post', 'brand', 'Additional social post', 'Single designed post', 799),
  item('brand-stationery', 'brand', 'Brand stationery', 'Business card, letterhead and similar', 2000, from),

  // Website design and development
  item('landing-page', 'website', 'Landing page', 'Single-page website with CTA and enquiry form', 9999),
  item('basic-business-website', 'website', 'Basic business website', 'Up to 5 standard pages', 19999),
  item('website-launch', 'website', 'Website Launch package', 'Discovery and requirements gathering, website structure and page planning, custom UI/UX design, up to 5 standard pages, responsive development, contact and enquiry form, basic technical SEO, agreed integrations, testing, deployment and handover.', 24999),
  item('advanced-business-website', 'website', 'Advanced business website', 'More complex layouts, integrations and functionality', 39999, from),
  item('ecommerce-website', 'website', 'E-commerce website', 'Product catalogue, cart, checkout and payment integration', 44999, from),
  item('booking-website', 'website', 'Booking website', 'Service listings, booking and enquiry functionality', 29999, from),
  item('website-redesign', 'website', 'Website redesign', 'Existing website design and UX improvement', 14999, from),
  item('additional-website-page', 'website', 'Additional website page', 'Additional standard page', 2000),
  item('custom-functionality', 'website', 'Custom functionality', 'Special features and integrations', 0, { custom: true }),

  // Complete digital presence
  item('complete-digital-presence', 'complete', 'Complete Digital Presence package', 'Brand Launch plus Website Launch.', 29999),

  // Meta Ads and digital marketing
  item('meta-ads-audit', 'meta', 'Meta Ads audit', 'Review of existing ad account and campaigns', 2999),
  item('meta-ads-setup', 'meta', 'Meta Ads setup', 'Campaign structure, audience and targeting setup', 4999),
  item('pixel-conversion-tracking', 'meta', 'Pixel and conversion tracking', 'Meta Pixel and event configuration', 2999),
  item('ad-creative-design', 'meta', 'Ad creative design', 'Individual campaign creative', 999),
  item('meta-ads-management', 'meta', 'Meta Ads management', 'Campaign planning, audience research, setup and monitoring, targeting optimisation, creative performance review, conversion tracking checks and monthly performance reporting.', 9999, monthly),
  item('advanced-ads-management', 'meta', 'Advanced ads management', 'Multiple campaigns and deeper optimisation', 14999, monthly),
  item('campaign-strategy', 'meta', 'Campaign strategy', 'Campaign planning and media recommendations', 3999),

  // SEO, GEO and AEO
  item('seo-audit', 'seo', 'SEO audit', 'Website SEO and technical review', 4999),
  item('technical-seo-setup', 'seo', 'Technical SEO setup', 'Indexing, metadata, sitemap and technical basics', 5999),
  item('on-page-seo', 'seo', 'On-page SEO', 'Page titles, headings, content and internal links', 4999),
  item('local-seo', 'seo', 'Local SEO', 'Local search optimisation and business profile guidance', 7999, monthly),
  item('standard-seo-management', 'seo', 'Standard SEO management', 'Ongoing organic search optimisation', 9999, monthly),
  item('advanced-seo-management', 'seo', 'Advanced SEO management', 'Broader SEO strategy and implementation', 14999, monthly),
  item('geo-optimisation', 'seo', 'GEO optimisation', 'Generative Engine Optimisation', 5999, monthly),
  item('aeo-optimisation', 'seo', 'AEO optimisation', 'Answer Engine Optimisation', 5999, monthly),
  item('search-visibility-package', 'seo', 'Search Visibility package', 'SEO, GEO and AEO strategy and agreed implementation', 14999, monthly),

  // AI and business automation (discovery-led)
  item('basic-workflow-automation', 'ai', 'Basic workflow automation', 'Automating a simple repetitive task', 14999),
  item('lead-capture-automation', 'ai', 'Lead capture automation', 'Capturing and organising incoming leads', 12999),
  item('whatsapp-automation', 'ai', 'WhatsApp automation', 'Enquiry and response workflows', 19999, from),
  item('appointment-automation', 'ai', 'Appointment automation', 'Booking reminders and scheduling workflows', 14999, from),
  item('ai-support-assistant', 'ai', 'AI customer support assistant', 'Scoped AI-powered support assistant', 24999, from),
  item('api-integrations', 'ai', 'API integrations', 'Connecting business tools and platforms', 9999, from),
  item('advanced-workflow-automation', 'ai', 'Advanced workflow automation', 'Multiple connected business workflows', 34999, from),
  item('automation-maintenance', 'ai', 'Automation maintenance', 'Monitoring and agreed workflow improvements', 4999, monthly),

  // CRO and website performance
  item('website-ux-audit', 'cro', 'Website UX audit', 'Usability and navigation review', 3999),
  item('conversion-audit', 'cro', 'Conversion audit', 'Review of enquiry and conversion journeys', 4999),
  item('landing-page-optimisation', 'cro', 'Landing page optimisation', 'Improve layout, messaging and CTA structure', 5999),
  item('website-speed-optimisation', 'cro', 'Website speed optimisation', 'Performance and loading improvements', 4999),
  item('conversion-rate-optimisation', 'cro', 'Conversion rate optimisation', 'Ongoing CRO improvements', 5999, monthly),
  item('analytics-setup', 'cro', 'Analytics setup', 'GA4 and relevant event tracking', 2999),
  item('performance-review', 'cro', 'Performance review', 'Monthly website performance report', 2999),

  // Studio care and ongoing support
  item('website-maintenance', 'care', 'Website maintenance', 'Basic updates and maintenance', 2999, monthly),
  item('website-updates', 'care', 'Website updates', 'Small content and design changes', 1999, from),
  item('seo-maintenance', 'care', 'SEO maintenance', 'Ongoing search optimisation', 4999, monthly),
  item('campaign-optimisation', 'care', 'Campaign optimisation', 'Ongoing campaign improvements', 4999, monthly),
  item('conversion-improvements', 'care', 'Conversion improvements', 'Regular UX and conversion enhancements', 5999, monthly),
  item('automation-enhancements', 'care', 'Automation enhancements', 'Agreed workflow improvements', 4999, monthly),
  item('complete-studio-care', 'care', 'Complete Studio Care', 'Combined website, search and performance support', 9999, { cadence: 'monthly', from: true }),
];

// The packages featured on the website. Everything else is shown on the Services page.
export type FeaturedPackage = { id: string; name: string; itemId?: string; custom?: string; note?: string };
export const FEATURED_PACKAGES: FeaturedPackage[] = [
  { id: 'brand-launch', name: 'Brand Launch', itemId: 'brand-launch' },
  { id: 'website-launch', name: 'Website Launch', itemId: 'website-launch' },
  { id: 'complete-digital-presence', name: 'Complete Digital Presence', itemId: 'complete-digital-presence', note: 'Brand Launch plus Website Launch as a bundle.' },
  { id: 'meta-ads-management', name: 'Meta Ads Management', itemId: 'meta-ads-management', custom: 'Custom offer terms' },
  { id: 'search-visibility', name: 'Search Visibility', itemId: 'search-visibility-package', custom: 'Custom offer terms' },
  { id: 'smart-automation', name: 'Smart Automation', itemId: 'basic-workflow-automation', custom: 'Custom offer terms' },
];

// Commercial settings. Change them here.
export const FIRST_THREE_DISCOUNT_PERCENT = 50;
export const ADVANCE_PERCENT = 50; // suggested project advance, the rest follows agreed milestones
export const FIRST_THREE_REGISTRATION_PAISE = 0;
// The standard registration fee is not decided yet. While this is null, only first-three clients can be quoted.
export const STANDARD_REGISTRATION_PAISE: number | null = null;

export const COMMERCIAL_TERMS = [
  'The first-three-client offer is a flat 50% off eligible initial project fees. Monthly retainers have their introductory period and renewal price agreed separately.',
  'Registration fee: waived for the first three clients.',
  'A project advance (suggested 50%) is paid before work starts. The remaining payment follows the agreed project milestones.',
  'Domain and hosting are charged separately.',
  'Third-party subscriptions are charged separately.',
  'Advertising budget is paid separately by the client.',
  'GST is additional, where applicable.',
];

export const formatINR = (paise: number) => {
  const rupees = paise / 100;
  return '₹' + rupees.toLocaleString('en-IN', { minimumFractionDigits: paise % 100 === 0 ? 0 : 2, maximumFractionDigits: 2 });
};

export const findItem = (id: string) => CATALOG.find((x) => x.id === id);
