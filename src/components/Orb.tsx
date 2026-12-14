import { Parallax } from './Reveal';

// A glossy bead used as parallax decoration. Desktop only, never intercepts clicks.
// `amount` sets how far it drifts relative to the page; a negative value drifts the other way.
export default function Orb({ className = '', size = '12vw', amount = 12, tone = 'pink' }: { className?: string; size?: string; amount?: number; tone?: 'pink' | 'violet' }) {
  return (
    <Parallax amount={amount} className={`pointer-events-none absolute hidden md:block ${className}`}>
      <div aria-hidden className={`rounded-full ${tone === 'violet' ? 'orb-violet' : 'orb'}`} style={{ width: size, height: size }} />
    </Parallax>
  );
}
