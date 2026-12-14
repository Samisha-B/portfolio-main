// Homepage copy. Edit the text here; components only render it.
// *asterisks* mark the italic accent words.

export type Beat = { kicker: string; title: string; text: string; ctas: { label: string; href: string; primary?: boolean }[] };

const beats: Beat[] = [
  {
    kicker: '',
    title: 'We make businesses *impossible* to ignore.',
    text: 'Creative websites. Distinctive brands. Intelligent automation. Everything your business needs to make its mark in the digital world.',
    ctas: [
      { label: "Let's build something", href: '/contact', primary: true },
      { label: 'Explore our work', href: '/work' },
    ],
  },
  {
    kicker: '01 / Brand identity',
    title: 'Brands people *recognise.*',
    text: 'Cohesive, distinctive identities that make a business easy to remember and easy to trust.',
    ctas: [{ label: 'Explore brand identity', href: '/services/brand-identity' }],
  },
  {
    kicker: '02 / Websites',
    title: 'Websites that *work* for you.',
    text: 'Purposeful sites that help customers understand your offer, trust it and take the next step.',
    ctas: [{ label: 'Explore websites', href: '/services/website-design-development' }],
  },
  {
    kicker: '03 / AI and automation, in development',
    title: 'Technology that *removes friction.*',
    text: 'Practical workflows that reduce repetitive admin. Discovery-led and coming soon, not yet a ready-to-buy service.',
    ctas: [{ label: 'See what is coming', href: '/services#ai-automation' }],
  },
  {
    kicker: 'Ready when you are',
    title: 'Let us build something *good.*',
    text: 'Tell us about your business and we will suggest a relevant next step.',
    ctas: [{ label: 'Start a project', href: '/contact', primary: true }],
  },
];

export const heroContent = {
  eyebrow: 'Creative digital studio',
  wordmark: 'SANG FROID',
  video: {
    mp4: '/video/sangfroid-hero.mp4',
    webm: '',
    poster: '/posters/hero.png',
    focal: '50% 50%',
    focalMobile: '55% 50%',
  },
  beats,
};

export const intro = {
  eyebrow: '(01) Studio',
  heading: 'Good businesses deserve *better digital* experiences.',
  paragraphs: [
    'We believe every business deserves a digital presence that reflects the quality of what it does.',
    'From the first impression to the final interaction, we bring together design, technology and intelligent systems to create experiences that work as beautifully as they look.',
  ],
};

export const problem = {
  eyebrow: 'The problem',
  heading: 'Sound *familiar?*',
  lead: 'Most good businesses are held back by the same few problems.',
  items: [
    { t: 'Your brand is easy to forget.', d: 'Without a recognisable, consistent identity, a good business blends in with everything around it.' },
    { t: 'Your website does not reflect the quality of your business.', d: 'A site that only looks good, or looks dated, makes it harder for customers to trust you.' },
    { t: 'Customers have to DM you to find out the basics.', d: 'Services, prices and bookings should not depend on social media messages.' },
    { t: 'Your digital presence feels fragmented.', d: 'Different looks, different channels and no clear central place for customers to land.' },
    { t: 'Repetitive tasks take time you do not have.', d: 'Manual follow-ups and disconnected tools slow everything down.' },
  ],
  cta: { label: 'See how we help', href: '/services' },
};

export const servicesIntro = {
  eyebrow: 'What we do',
  heading: 'Three ways we *help.*',
};

export const approach = {
  eyebrow: 'Our approach',
  heading: 'From idea to something real.',
  steps: [
    { n: '01', t: 'Discover', d: 'Understand the business, audience and objectives.' },
    { n: '02', t: 'Strategise', d: 'Define the direction, priorities and scope.' },
    { n: '03', t: 'Create', d: 'Design and develop the solution.' },
    { n: '04', t: 'Refine', d: 'Review, test and improve.' },
    { n: '05', t: 'Launch', d: 'Deliver and hand over the finished experience.' },
  ],
};

export const why = {
  eyebrow: 'Why Sang Froid',
  heading: 'A *thoughtful* approach.',
  items: [
    'Thoughtful design with a clear purpose.',
    'Technology that solves actual business problems.',
    'Experiences designed around customers.',
    'Attention to both visual quality and functionality.',
    'Solutions that can grow with the business.',
  ],
};

export const aboutPreview = {
  eyebrow: 'About us',
  heading: 'Creative minds. *Technical* thinking.',
  paragraphs: [
    'Sang Froid is a creative digital studio that brings design, development and automation together under one roof.',
    'We start by understanding the business, make purposeful decisions, communicate clearly and take responsibility for delivery.',
  ],
  people: [
    { role: 'Creative direction', note: 'Introduction coming soon' },
    { role: 'Technology', note: 'Introduction coming soon' },
  ],
  cta: { label: 'Meet the studio', href: '/about' },
};

export const insightsPreview = {
  eyebrow: 'Insights',
  heading: 'Useful *reading.*',
  lead: 'Practical articles on branding, websites, online visibility and business technology. These are placeholders until the first articles are published.',
  cta: { label: 'All insights', href: '/insights' },
};

export const finalCta = {
  heading: 'Your next digital *chapter* starts here.',
  text: 'Tell us about your business and what you want to achieve. We will suggest a relevant next step.',
  cta: { label: 'Start a project', href: '/contact' },
};
