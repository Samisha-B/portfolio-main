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
      <a href='#main' className='sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-peony focus:px-4 focus:py-2 focus:text-plum'>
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
