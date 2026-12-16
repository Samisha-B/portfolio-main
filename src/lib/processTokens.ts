// Tokens for the Our Process gallery wall: spring values, depth-of-field, parallax speeds and the neutral metal / wall colours.
// Brand colours come from CSS variables (see brandTokens.ts); only the neutral metal shades and the wall end-stop live here.
export const processTokens = {
  panel: { w: 380, gap: 56 },
  pin: '+=380%',
  perspective: 1400,
  focus: { scale: 1.04 },
  neighbour: { scale: 0.94, opacity: 0.6, blur: 2, rotateY: 3 },
  // Damped spring used for the panel swing (stiffness 90, damping 9, unit mass).
  spring: { stiffness: 90, damping: 9, duration: 1.8 },
  swing: { min: 0.8, max: 2.2 }, // degrees; scroll speed sets the amplitude
  tiltMax: 4,
  parallax: { wall: 0.3, beam: 0.4, rail: 0.6, ill: 8 },
  wall: { from: 'var(--color-pearl)', to: '#f3ecf8' },
  metal: { hi: '#f4f1f8', mid: '#c4bfd0', lo: '#8a849a', dark: '#5e5870' },
  cable: '#17101f',
} as const;

// Real damped-spring easing, usable as a GSAP ease function: x(t) = 1 - e^(-zeta*wn*t) * (cos(wd*t) + (zeta*wn/wd) * sin(wd*t)).
export const springEase = (k: { stiffness: number; damping: number; duration: number } = processTokens.spring) => {
  const wn = Math.sqrt(k.stiffness);
  const z = k.damping / (2 * Math.sqrt(k.stiffness));
  const wd = wn * Math.sqrt(1 - z * z);
  return (t: number) => {
    if (t >= 1) return 1;
    const tau = t * k.duration;
    return 1 - Math.exp(-z * wn * tau) * (Math.cos(wd * tau) + ((z * wn) / wd) * Math.sin(wd * tau));
  };
};
