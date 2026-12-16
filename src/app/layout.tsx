import type { Metadata, Viewport } from 'next';
import { Fraunces, Poppins } from 'next/font/google';
import './globals.css';
import './grid.css';
import { brand } from '@/brand.config';
import { brandCss, palette } from '@/lib/brandTokens';
import { isProduction } from '@/lib/seo';
import SmoothScroll from '@/components/SmoothScroll';
import Loader from '@/components/Loader';
import JsonLd from '@/components/JsonLd';

// Headings and the wordmark: Fraunces italic with the SOFT axis (set to maximum in globals.css, weight 900).
// Everything else (body, navigation, buttons, labels): Poppins. --font-serif is an alias of --font-display (see globals.css).
const display = Fraunces({ subsets: ['latin'], style: ['italic'], axes: ['SOFT', 'opsz'], variable: '--font-display' });
const body = Poppins({ subsets: ['latin'], weight: ['300', '400', '500', '600'], variable: '--font-body' });

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title: { default: `${brand.name} | ${brand.tagline}`, template: `%s | ${brand.name}` },
  description: brand.description,
  openGraph: { title: `${brand.name} | ${brand.tagline}`, description: brand.description, type: 'website', siteName: brand.name },
  twitter: { card: 'summary_large_image', title: brand.name, description: brand.description },
  // Previews and local builds are never indexed; production is.
  robots: isProduction ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: palette.ink };

const boot = `try{var d=document.documentElement;if(sessionStorage.getItem('sf-loaded')){d.classList.add('seen','is-ready')}else{d.classList.add('is-loading')}}catch(e){}`;

// Facts only: no address, phone, ratings or reviews are published until they exist.
// Sang Froid is also a common French phrase, so the entity is always described as a creative digital studio.
const base = brand.siteUrl.replace(/\/$/, '');
const sameAs = [brand.instagram, brand.linkedin].filter(Boolean);
const graph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${base}/#organization`,
      name: brand.name,
      alternateName: 'Sang Froid Studio',
      url: base,
      description: brand.description,
      disambiguatingDescription: 'Sang Froid Studio is a creative digital studio for brand identity, website design and development, business automation, and performance marketing. It is not related to the French phrase of the same name.',
      ...(brand.email ? { email: brand.email, contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: brand.email, availableLanguage: 'English' } } : {}),
      ...(sameAs.length ? { sameAs } : {}),
      knowsAbout: ['Brand identity', 'Website design and development', 'Business automation', 'Meta Ads', 'Conversion rate optimisation', 'Search engine optimisation'],
    },
    {
      '@type': 'WebSite',
      '@id': `${base}/#website`,
      url: base,
      name: brand.name,
      description: brand.description,
      publisher: { '@id': `${base}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' suppressHydrationWarning className={`${display.variable} ${body.variable}`}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: brandCss }} />
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <noscript><style>{`[data-loader]{display:none}`}</style></noscript>
      </head>
      <body>
        <JsonLd data={graph} />
        <Loader />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
