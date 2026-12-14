// Placeholder, data-driven copy for the opening experience.
// Update the text here (see the two Markdown plan files) without touching components.
// Use *asterisks* around words that should render as the italic accent.

export const heroContent = {
  eyebrow: 'Creative digital studio',
  wordmark: 'SANG FROID',
  headline: 'We make businesses *impossible* to ignore.',
  support: 'Creative websites. Distinctive brands. Intelligent automation. Everything your business needs to make its mark in the digital world.',
  primaryCta: { label: "Let's build something", href: '#contact' },
  secondaryCta: { label: 'Explore our work', href: '#work' },
  pillars: ['Creative branding', 'Purposeful websites', 'Practical digital technology'],
  // Background the hero settles into; matches the FirstContentSection background (sf-plum).
  endBg: '#35104F',
  video: {
    mp4: '/video/sangfroid-hero.mp4',
    webm: '',
    poster: '/posters/hero.jpg',
    focal: '50% 50%',
    focalMobile: '55% 50%',
  },
};

export const firstSection = {
  eyebrow: '(01) Studio',
  heading: 'Where creative *branding*, purposeful websites and practical technology meet.',
  paragraphs: [
    'We help businesses build a stronger digital presence through thoughtful branding, purposeful websites and practical technology.',
    'A brand should be recognisable. A website should make it easier for customers to understand, trust and choose you. Technology should reduce friction, not add complexity.',
  ],
  image: { src: '/posters/hero.jpg', caption: 'Placeholder image. Replace with studio or project imagery.' },
  pillars: [
    { n: '01', title: 'Creative branding.', text: 'Identities that make a business recognisable, consistent and easy to remember.' },
    { n: '02', title: 'Purposeful websites.', text: 'Sites built around what customers need to understand, trust and do next.' },
    { n: '03', title: 'Practical digital technology.', text: 'Automation and integrations that reduce friction instead of adding complexity.' },
  ],
};
