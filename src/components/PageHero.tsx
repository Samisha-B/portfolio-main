import { Fade, Words } from './Reveal';

export default function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section data-theme='dark' className='grain atmos relative overflow-hidden bg-plum px-6 pb-20 pt-40 text-blush md:px-16 md:pb-32 md:pt-56'>
      <p className='eyebrow'>{eyebrow}</p>
      <Words as='h1' text={title} className='mt-8 max-w-[16ch] font-display text-[12vw] font-light leading-[0.96] tracking-tightest md:text-[7.4vw]' />
      {intro ? (
        <Fade>
          <p className='mt-10 max-w-xl text-lg text-blush/75'>{intro}</p>
        </Fade>
      ) : null}
    </section>
  );
}
