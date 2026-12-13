import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Work from '@/components/Work';
import EnquiryForm from '@/components/EnquiryForm';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import { Intro, Problem, Services, Why, Process, About, Trust, FinalCta } from '@/components/Sections';

export default function Page() {
  return (
    <>
      <a href='#main' className='sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-peony focus:px-4 focus:py-2 focus:text-plum'>
        Skip to content
      </a>
      <ScrollProgress />
      <Nav />
      <main id='main'>
        <Hero />
        <Intro />
        <Problem />
        <Services />
        <Work />
        <Why />
        <Process />
        <About />
        <Trust />
        <FinalCta />
        <EnquiryForm />
      </main>
      <Footer />
    </>
  );
}
