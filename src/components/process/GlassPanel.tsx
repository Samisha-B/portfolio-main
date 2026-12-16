import Link from 'next/link';
import { processClosing } from '@/lib/processContent';
import { processTokens as T } from '@/lib/processTokens';
import { illustrations } from './ProcessIllustrations';
import { CircuitTraces, EdgeTrace } from './CircuitTraces';
import { CableSpan, Clip } from './RailAndClips';

export type PanelData = {
  n: string;
  label: string;
  title: string;
  items?: string[];
  groups?: { label: string; text: string }[];
  deliverable?: string;
  last?: boolean;
};

type Props = {
  data: PanelData;
  index: number;
  total: number;
  active: boolean;
  near: boolean;
  pin: boolean;
  onFocus?: () => void;
};

// One acrylic panel. Layers: contact shadow + long soft shadow, frosted fill, edge refraction, sheen band, two drilled mounting holes,
// a nested illustration window with registration marks, then meta line, numeral + headline, list and deliverable footer.
// Everything is real DOM text and always present. Classes (pg-*) are defined in ProcessSection.
export function GlassPanel({ data, index, total, active, near, pin, onFocus }: Props) {
  const Ill = illustrations[index];
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    <li
      data-panel
      data-active={active ? 'true' : 'false'}
      aria-current={active ? 'step' : undefined}
      className='relative shrink-0'
      style={pin ? { width: T.panel.w, perspective: T.perspective } : undefined}
    >
      {pin && index < total - 1 && <CableSpan />}
      <div data-pos className='relative' style={{ transformOrigin: '50% 40%' }}>
        <div data-swing className='relative' style={{ transformOrigin: '50% 0%' }}>
          <Clip className='-top-4 left-[16%]' />
          <Clip className='-top-4 right-[16%]' />
          <article data-tilt data-near={near ? 'true' : 'false'} tabIndex={0} onFocus={onFocus} aria-label={`Step ${data.n}: ${data.label}`} className='pg group/pg p-5 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--color-hot)]'>
            <span aria-hidden className='pg-hole left-[16%] top-[26px]' />
            <span aria-hidden className='pg-hole right-[16%] top-[26px]' />

            <div className='pg-win relative mt-5 aspect-[16/10] overflow-hidden rounded-[10px]'>
              <div data-ill className='absolute -inset-x-[10%] inset-y-0' style={{ transform: 'translateX(calc(var(--ill, 0) * 1%))' }}><Ill /></div>
              <span aria-hidden className='pg-reg left-1.5 top-1.5'>+</span>
              <span aria-hidden className='pg-reg bottom-1.5 right-1.5'>+</span>
            </div>
            <CircuitTraces />
            <EdgeTrace />

            <p className='pg-meta mt-4'>{data.n} / {pad(total)} — {data.label}</p>

            <div className='mt-2 flex items-end gap-4'>
              <span className='relative shrink-0 font-serif text-[64px] italic leading-[56px] text-royal [font-variant-numeric:tabular-nums]'>
                {data.n}
                <span aria-hidden className='pa-draw absolute -bottom-1 left-0 h-[2px] w-full origin-left bg-hot' style={{ ['--d' as string]: '0.1s' } as React.CSSProperties} />
              </span>
              <h3 className='pb-1 font-display text-[20px] font-light uppercase leading-[24px] tracking-[0.04em] text-ink'>{data.title}</h3>
            </div>

            {data.items && (
              <ul className='mt-4 [&>li:first-child]:border-t-0'>
                {data.items.map((it, i) => (
                  <li key={it} className='pg-li flex items-start gap-3 border-t border-royal/15 py-2 text-[14px] leading-[16px] text-ink' style={{ ['--i' as string]: i } as React.CSSProperties}>
                    <span aria-hidden className='mt-[6px] h-1 w-1 shrink-0 rounded-full bg-hot' />{it}
                  </li>
                ))}
              </ul>
            )}

            {data.groups && (
              <dl className='mt-4'>
                {data.groups.map((g, i) => (
                  <div key={g.label} className='pg-li border-t border-royal/15 py-2 first:border-t-0' style={{ ['--i' as string]: i } as React.CSSProperties}>
                    <dt className='text-[10px] font-medium uppercase tracking-[0.18em] text-pinktext'>{g.label}</dt>
                    <dd className='mt-1 text-[14px] leading-[16px] text-ink'>{g.text}</dd>
                  </div>
                ))}
              </dl>
            )}

            {data.deliverable && (
              <p className='mt-4 flex items-center justify-between gap-3 border-t border-royal/20 pt-3 text-[10.5px] font-medium uppercase tracking-[0.12em] text-ink [font-variant-numeric:tabular-nums]'>
                <span>Deliverable: {data.deliverable}</span>
                <svg aria-hidden width='22' height='10' viewBox='0 0 22 10' fill='none' stroke='var(--color-royal)' strokeWidth='1.2'><path d='M0 5H22' /><circle cx='14' cy='5' r='3' fill='var(--color-peach)' /></svg>
              </p>
            )}

            {data.last && (
              <div className='mt-4 border-t border-royal/20 pt-4'>
                <p className='font-display text-[20px] font-light leading-[24px] tracking-tight text-ink'>{processClosing.heading}</p>
                <p className='mt-1 text-[14px] text-ink/80'>{processClosing.text}</p>
                <Link href={processClosing.cta.href} className='pg-cta mt-4 inline-flex items-center gap-3'>
                  <span>{processClosing.cta.label}</span>
                  <span aria-hidden>→</span>
                </Link>
              </div>
            )}
          </article>
        </div>
      </div>
    </li>
  );
}
