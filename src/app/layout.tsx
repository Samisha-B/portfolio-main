import type { Metadata, Viewport } from 'next';
import { Inter, Inter_Tight, Instrument_Serif } from 'next/font/google';
import './globals.css';
import { brand } from '@/brand.config';
import { brandCss, palette } from '@/lib/brandTokens';
import SmoothScroll from '@/components/SmoothScroll';
import Loader from '@/components/Loader';
import JsonLd from '@/components/JsonLd';

const display = Inter_Tight({ subsets: ['latin'], weight: ['300', '400', '500'], variable: '--font-display' });
const body = Inter({ subsets: ['latin'], variable: '--font-body' });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['italic', 'normal'], variable: '--font-serif' });

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title: { default: `${brand.name} | ${brand.tagline}`, template: `%s | ${brand.name}` },
  description: brand.description,
  openGraph: { title: `${brand.name} | ${brand.tagline}`, description: brand.description, type: 'website', siteName: brand.name },
  twitter: { card: 'summary_large_image', title: brand.name, description: brand.description },
};

export const viewport: Viewport = { themeColor: palette.ink };

const boot = `try{var d=document.documentElement;if(sessionStorage.getItem('sf-loaded')){d.classList.add('seen','is-ready')}else{d.classList.add('is-loading')}}catch(e){}`;

// Facts only: no address, phone, ratings or reviews are published until they exist.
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
      ...(brand.email ? { email: brand.email } : {}),
      ...(sameAs.length ? { sameAs } : {}),
      knowsAbout: ['Brand identity', 'Website design and development', 'Business automation'],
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
    <html lang='en' suppressHydrationWarning className={`${display.variable} ${body.variable} ${serif.variable}`}>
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
