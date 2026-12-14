import { Fade, Words } from './Reveal';

export default function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section data-theme='dark' className='grain atmos relative overflow-hidden bg-plum px-6 pb-12 pt-32 text-blush md:px-16 md:pb-20 md:pt-44'>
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
