// Short copy for the homepage cards ("Four ways we help"). The service pages keep their full lists in siteContent.ts.
export const serviceCards: Record<string, { line: string; bullets: string[] }> = {
  'brand-identity': {
    line: 'A look people recognise and remember.',
    bullets: ['Logo and variations', 'Colours and typography', 'Simple usage guide'],
  },
  'website-design-development': {
    line: 'A website that explains your business and turns visits into enquiries.',
    bullets: ['Discovery and requirements', 'Page plan and content guidance', 'Custom responsive build'],
  },
  'ai-automation': {
    line: 'Less repetitive work.',
    bullets: ['Enquiry routing and lead capture', 'Booking reminders', 'Support assistants for defined tasks'],
  },
  'performance-growth': {
    line: 'Ads, conversion and search, measured and improved.',
    bullets: ['Meta Ads setup and tracking', 'Conversion rate optimisation', 'SEO, GEO and AEO visibility'],
  },
};
