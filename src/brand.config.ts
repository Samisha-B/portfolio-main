// Single source of truth for the temporary brand. Rename here later.
export const brand = {
  name: 'SANG FROID',
  tagline: 'You Grow. We Handle.',
  positioning: 'Thoughtful brands, purposeful websites and practical technology for businesses ready to grow.',
  description:
    'Sangfroid is a creative-technology studio helping businesses build a stronger digital presence through thoughtful branding, purposeful websites and practical technology.',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? '',
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? '',
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? '',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
};
