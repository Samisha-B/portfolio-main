import Link from 'next/link';
import { applyHref, firstThree, type Slot } from '@/lib/slotsContent';
import LiveSitePreview from '@/components/LiveSitePreview';

const num = (n: number) => String(n).padStart(2, '0');

function Tag({ children, tone = 'solid' }: { children: React.ReactNode; tone?: 'solid' | 'line' }) {
  return (
    <span className={`inline-block px-3 py-1 text-[10px] uppercase tracking-[0.22em] ${tone === 'solid' ? 'bg-royal text-peach' : 'border border-orchid/60 text-orchid'}`}>{children}</span>
  );
}

// Slot 01-style card: a real, completed client. Empty fields show clearly marked placeholders.
function ShowcaseCard({ s }: { s: Slot }) {
  const ready = Boolean(s.clientName);
  const live = ready && s.previewMode === 'live' && Boolean(s.siteUrl);
  return (
    <article className='flex h-full flex-col border border-peach/25 bg-royal/25 p-6 md:p-8'>
      <div className='flex items-center justify-between gap-4'>
        <span className='font-serif text-3xl italic text-bloom'>{num(s.id)}</span>
        <Tag>Booked · Completed</Tag>
      </div>

      {live ? (
        <LiveSitePreview url={s.siteUrl} title={`${s.clientName} website, live preview`} />
      ) : (
        <div className='img-zoom mt-6 aspect-[16/10] overflow-hidden border border-peach/20 bg-ink/60'>
          {s.previewImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={s.previewImage} alt={`${s.clientName} website preview`} loading='lazy' className='h-full w-full object-cover' />
          ) : (
            <div className='flex h-full items-center justify-center p-4 text-center text-[11px] uppercase tracking-[0.2em] text-dusty'>Website preview to be added</div>
          )}
        </div>
      )}

      <p className='mt-6 text-[11px] uppercase tracking-[0.22em] text-dusty'>{s.category || 'Business category to be added'}</p>
      <h3 className='mt-2 font-display text-3xl font-light leading-tight tracking-tight md:text-4xl'>{s.clientName || 'Client name to be added'}</h3>
      <p className='mt-3 text-base text-peach/80'>{s.description || 'Project description to be added by the studio team.'}</p>

      {s.services.length > 0 && (
        <ul className='mt-5 flex flex-wrap gap-2'>
          {s.services.map((x) => <li key={x} className='border border-peach/25 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-peach/80'>{x}</li>)}
        </ul>
      )}

      {s.review.quote ? (
        <figure className='mt-6 border-l border-orchid pl-4'>
          <blockquote className='font-serif text-lg italic text-peach/90'>{s.review.quote}</blockquote>
          {s.review.author && <figcaption className='mt-2 text-[11px] uppercase tracking-[0.2em] text-dusty'>{s.review.author}</figcaption>}
        </figure>
      ) : (
        <p className='mt-6 border-l border-peach/25 pl-4 text-sm text-dusty'>Client review to be added once approved.</p>
      )}

      <div className='mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-8'>
        {ready && s.siteUrl && (
          <a href={s.siteUrl} target='_blank' rel='noopener noreferrer' className='btn btn-accent'>
            Visit website
            <span aria-hidden className='arr'>↗</span>
          </a>
        )}
        {s.caseStudyHref && <Link href={s.caseStudyHref} className='link-u text-[11px] uppercase tracking-[0.22em]'>Read the story</Link>}
      </div>
    </article>
  );
}

function ProgressCard({ s }: { s: Slot }) {
  return (
    <article className='flex h-full flex-col border border-peach/20 p-6 md:p-8'>
      <div className='flex items-center justify-between gap-4'>
        <span className='font-serif text-3xl italic text-bloom'>{num(s.id)}</span>
        <Tag>{firstThree.inProgress.label}</Tag>
      </div>
      <div aria-hidden className='mt-6 aspect-[4/3] border border-dashed border-peach/25 p-5'>
        <div className='h-1.5 w-2/3 bg-peach/20' />
        <div className='mt-3 h-1.5 w-1/2 bg-peach/12' />
        <div className='mt-8 h-16 border border-peach/15' />
      </div>
      <div aria-hidden className='mt-6 h-px w-full overflow-hidden bg-peach/15'>
        <div className='h-px w-1/3 bg-orchid motion-safe:animate-pulse' />
      </div>
      <p className='mt-6 font-serif text-xl italic text-peach/90'>{firstThree.inProgress.text}</p>
      <p className='mt-auto pt-6 text-sm text-dusty'>{firstThree.inProgress.hidden}</p>
    </article>
  );
}

function OpenCard({ s, last }: { s: Slot; last: boolean }) {
  return (
    <article className='flex h-full flex-col border border-dashed border-orchid/60 p-6 motion-safe:animate-pulse md:p-8 [animation-duration:4s]'>
      <div className='flex items-center justify-between gap-4'>
        <span className='font-serif text-3xl italic text-bloom'>{num(s.id)}</span>
        <Tag tone='line'>{last ? firstThree.available.label : 'Available'}</Tag>
      </div>
      <div aria-hidden className='mt-6 flex aspect-[4/3] items-center justify-center border border-dashed border-peach/20'>
        <span className='font-serif text-6xl italic text-peach/25'>+</span>
      </div>
      <h3 className='mt-6 font-display text-3xl font-light leading-tight tracking-tight'>{firstThree.available.title}</h3>
      <p className='mt-3 text-base text-peach/80'>{firstThree.available.text}</p>
      <div className='mt-auto pt-8'>
        <Link href={applyHref} className='btn btn-accent'>
          {firstThree.available.cta}
          <span aria-hidden className='arr'>→</span>
        </Link>
      </div>
    </article>
  );
}

function TakenCard({ s }: { s: Slot }) {
  return (
    <article className='flex h-full flex-col border border-peach/20 p-6 md:p-8'>
      <div className='flex items-center justify-between gap-4'>
        <span className='font-serif text-3xl italic text-bloom'>{num(s.id)}</span>
        <Tag>{firstThree.taken.label}</Tag>
      </div>
      <h3 className='mt-10 font-display text-3xl font-light leading-tight tracking-tight'>{firstThree.taken.title}</h3>
      <p className='mt-3 text-base text-peach/80'>{firstThree.taken.text}</p>
    </article>
  );
}

export function FirstThreeSlots({ slots }: { slots: Slot[] }) {
  const openSlots = slots.filter((s) => s.status === 'available');
  return (
    <section id='first-three' data-theme='dark' aria-labelledby='first-three-heading' className='grain grad-plum relative overflow-hidden bg-deep px-6 py-24 text-peach md:px-16 md:py-32'>
      <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(45% 50% at 100% 100%, rgba(141,75,232,0.3), transparent 70%)' }} />
      <div className='relative'>
        <p className='eyebrow'>{firstThree.eyebrow}</p>
        <h2 id='first-three-heading' className='mt-5 font-display text-[12vw] font-light uppercase leading-[0.95] tracking-tightest md:text-[5.6vw]'>{firstThree.heading}</h2>
        <p className='mt-5 max-w-xl font-serif text-xl italic text-bloom md:text-2xl'>{firstThree.sub}</p>

        <div className='mt-12 grid gap-6 md:mt-16 md:grid-cols-3 md:gap-8'>
          {slots.map((s) => {
            if (s.status === 'completed') return <div key={s.id} className='md:-mt-4'><ShowcaseCard s={s} /></div>;
            if (s.status === 'in_progress') return <ProgressCard key={s.id} s={s} />;
            if (s.status === 'available') return <OpenCard key={s.id} s={s} last={openSlots.length === 1} />;
            return <TakenCard key={s.id} s={s} />;
          })}
        </div>
      </div>
    </section>
  );
}
