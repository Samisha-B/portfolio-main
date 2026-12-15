// First-three-clients campaign: copy and slot data. Edit here; components only render it.
// Slot status drives everything: when no slot is 'available', the offer shows as fully claimed.
// This file is the temporary source of truth. In Stage 2/3 it will be replaced by database-backed slots.

export type SlotStatus = 'available' | 'booked' | 'in_progress' | 'completed';

export type Slot = {
  id: 1 | 2 | 3;
  status: SlotStatus;
  // Public client details. Leave empty until approved for public display.
  clientName: string;
  category: string;
  siteUrl: string;
  previewImage: string;
  // 'live' runs the website inside the card; anything else shows the still image.
  previewMode?: 'image' | 'live';
  description: string;
  services: string[];
  review: { quote: string; author: string };
  caseStudyHref: string;
};

// TODO(team): fill slot 1 with the real client's details, website URL, screenshot and approved review.
// Never add an invented testimonial. Empty fields render a clearly marked placeholder.
export const slots: Slot[] = [
  {
    id: 1,
    status: 'completed',
    clientName: '',
    category: '',
    siteUrl: '',
    previewImage: '',
    description: '',
    services: [],
    review: { quote: '', author: '' },
    caseStudyHref: '',
  },
  {
    id: 2,
    status: 'in_progress',
    clientName: '',
    category: '',
    siteUrl: '',
    previewImage: '',
    description: '',
    services: [],
    review: { quote: '', author: '' },
    caseStudyHref: '',
  },
  {
    id: 3,
    status: 'available',
    clientName: '',
    category: '',
    siteUrl: '',
    previewImage: '',
    description: '',
    services: [],
    review: { quote: '', author: '' },
    caseStudyHref: '',
  },
];

export const availableCount = slots.filter((s) => s.status === 'available').length;
export const offerOpen = availableCount > 0;

// Both offer CTAs lead to the application questionnaire.
export const applyHref = '/apply';
export const howItWorksHref = '#process';

export const offer = {
  eyebrow: 'Launch offer',
  headline: 'Three spots. One big opportunity.',
  closedHeadline: 'All three spots are now claimed.',
  text: "We're opening our doors to our first three selected clients with an exclusive launch offer. Get your next digital upgrade at a special introductory price.",
  closedText: 'Our first three collaborations are booked. Get in touch to hear about working with us.',
  perks: [
    { big: '50%', label: 'Flat 50% off for the first three clients.' },
    { big: 'Zero', label: 'Zero registration fee for the first three clients.' },
  ],
  womenLed: {
    title: 'Women-led business? Tell us when you apply.',
    text: 'Eligible women-led businesses may qualify for an additional benefit. Eligibility and details are confirmed individually after review.',
  },
  cta: 'Apply for the offer',
  secondary: 'How it works',
  closedCta: 'Start a project',
  closedHref: '/contact',
  note: 'The offer applies to the first three client slots, not the first three applicants. Applications are reviewed before a slot is assigned.',
};

export const firstThree = {
  eyebrow: 'Our first three',
  heading: 'Our first three.',
  sub: 'Three businesses. Three collaborations. The beginning of something good.',
  inProgress: {
    label: 'Booked · In progress',
    text: "One more collaboration is officially underway. We're currently bringing this project to life.",
    hidden: 'Client identity and project details stay private until approved for public display.',
  },
  available: {
    label: 'One spot left',
    title: 'Your business could be next.',
    text: 'One final spot is available under our exclusive first-three-client launch offer.',
    cta: 'Apply now',
  },
  taken: {
    label: 'Booked',
    title: 'This spot has been claimed.',
    text: 'All three launch spots are now booked.',
  },
};
