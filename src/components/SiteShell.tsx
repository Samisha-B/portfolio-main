import type { ReactNode } from 'react';
import Nav from './Nav';
import Footer from './Footer';
import ScrollSync from './ScrollSync';
import SiteFx from './SiteFx';
import Cursor from './Cursor';
import OfferStrip from './offer/OfferStrip';
import { getSlots } from '@/lib/slotsData';

export default async function SiteShell({ children }: { children: ReactNode }) {
  const slots = await getSlots();
  const left = slots.filter((s) => s.status === 'available').length;
  return (
    <>
      {/* Hidden until a keyboard user tabs to it (focus-visible, not focus). */}
      <a href='#main' className='sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:z-[200] focus-visible:rounded-full focus-visible:bg-hot focus-visible:px-5 focus-visible:py-3 focus-visible:text-ink'>
        Skip to content
      </a>
      <SiteFx />
      <Cursor />
      <OfferStrip left={left} total={slots.length} />
      <Nav />
      <main id='main'>{children}</main>
      <Footer />
      <ScrollSync />
    </>
  );
}
