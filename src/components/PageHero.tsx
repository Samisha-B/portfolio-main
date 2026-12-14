import { Fade, Words } from './Reveal';
import Orb from './Orb';

export default function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section data-theme='dark' className='grain atmos relative overflow-hidden bg-plum px-6 pb-12 pt-32 text-blush md:px-16 md:pb-20 md:pt-44'>
      <Orb className='-right-[3vw] top-[6vw]' size='11vw' amount={14} />
      <Orb className='right-[16vw] bottom-[2vw]' size='3.4vw' amount={-18} tone='violet' />
      <p className='eyebrow relative'>{eyebrow}</p>
      <Words as='h1' text={title} className='relative mt-6 max-w-[16ch] font-display text-[12vw] font-light leading-[0.96] tracking-tightest md:text-[7vw] [&_.italic]:text-hot' />
      {intro ? (
        <Fade className='relative'>
          <p className='mt-8 max-w-xl text-lg text-blush/75'>{intro}</p>
        </Fade>
      ) : null}
    </section>
  );
}
