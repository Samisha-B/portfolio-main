'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotion } from '../home/motionKit';
import { PROJECTS } from '@/lib/siteContent';
import { conceptTones } from '@/lib/conceptTones';

// An endlessly scrolling wall of Instagram-style posts: three columns that drift in alternating directions.
// HONEST CONTENT: the studio has no client reviews yet, so the posts are the six self-initiated concept projects, written as posts
// and labelled "Concept". No names, handles, ratings, results or testimonials are invented, and there is no verified tick.
// When real, permitted reviews exist, add them to REVIEWS below (name, handle, text, optional badge/image) and they replace the concept posts.
type Post = { key: string; name: string; sub: string; text: string; badge?: string; image?: { tone: string; label: string } };

const REVIEWS: Post[] = []; // real client reviews go here later

const byIndex = (i: number) => PROJECTS[i % PROJECTS.length];
const concept = (i: number, field: 'desc' | 'challenge' | 'approach', image = false): Post => {
  const p = byIndex(i);
  return {
    key: `${p.slug}-${field}`,
    name: p.name,
    sub: `Concept \u00b7 ${p.industry}`,
    text: p[field],
    badge: field === 'approach' ? p.services : 'Self-initiated concept',
    image: image ? { tone: conceptTones[p.slug] ?? 'bg-mid text-orchid', label: p.name } : undefined,
  };
};

const conceptCols: Post[][] = [
  [concept(0, 'desc', true), concept(3, 'approach'), concept(5, 'challenge')],
  [concept(1, 'challenge'), concept(2, 'desc', true), concept(4, 'approach')],
  [concept(2, 'approach'), concept(4, 'desc', true), concept(0, 'challenge')],
];

const cols: Post[][] = REVIEWS.length
  ? [0, 1, 2].map((c) => REVIEWS.filter((_, i) => i % 3 === c))
  : conceptCols;

function Card({ post }: { post: Post }) {
  return (
    <article className='rounded-[20px] border p-4 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.6)]' style={{ background: '#241b38', borderColor: 'rgba(255,255,255,0.12)' }}>
      <header className='flex items-center gap-3'>
        <span aria-hidden className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full p-[2px]' style={{ background: 'linear-gradient(135deg, #ff3d9a, #ff9a3d)' }}>
          <span className='flex h-full w-full items-center justify-center rounded-full text-[14px] font-bold text-peach' style={{ background: '#241b38' }}>{post.name.charAt(0)}</span>
        </span>
        <span className='min-w-0 flex-1'>
          <span className='block truncate text-[14px] font-bold leading-tight text-white'>{post.name}</span>
          <span className='block truncate text-[12px] leading-tight text-[color:var(--text-on-dark-muted)]'>{post.sub}</span>
        </span>
        <svg aria-hidden viewBox='0 0 24 24' className='h-5 w-5 shrink-0 text-[color:var(--text-on-dark-muted)]' fill='currentColor'><circle cx='5' cy='12' r='1.8' /><circle cx='12' cy='12' r='1.8' /><circle cx='19' cy='12' r='1.8' /></svg>
      </header>
      <p className='mt-3 text-[15px] leading-[1.5] text-white'>{post.text}</p>
      {post.badge && <span className='mt-3 inline-block rounded-full px-3 py-1 text-[12px] font-medium' style={{ background: 'rgba(255,61,154,0.16)', color: '#ff7ab8', border: '1px solid rgba(255,61,154,0.4)' }}>{post.badge}</span>}
      {post.image && (
        <div className={`mt-3 flex aspect-[4/5] flex-col justify-between rounded-2xl p-4 ${post.image.tone}`}>
          <span className='text-[12px] font-medium uppercase opacity-80'>Concept</span>
          <span className='text-[20px] font-bold leading-tight'>{post.image.label}</span>
        </div>
      )}
    </article>
  );
}

const DURATIONS = [52, 64, 58];

export default function ReviewWall() {
  const ref = useRef<HTMLDivElement>(null);

  // Each column holds its posts twice and moves exactly half its height, so the loop never jumps. Only transform animates.
  // It pauses while off screen and while the pointer is over the wall. Reduced motion: no movement.
  useMotion(ref, (el) => {
    gsap.registerPlugin(ScrollTrigger);
    const tracks = Array.from(el.querySelectorAll<HTMLElement>('[data-track]'));
    const tweens = tracks.map((t, i) => {
      const up = i % 2 === 0;
      return gsap.fromTo(t, { yPercent: up ? 0 : -50 }, { yPercent: up ? -50 : 0, duration: DURATIONS[i % 3], ease: 'none', repeat: -1, paused: true });
    });
    let inView = false;
    let hover = false;
    const sync = () => tweens.forEach((t) => (inView && !hover ? t.play() : t.pause()));
    const st = ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (s) => { inView = s.isActive; sync(); } });
    inView = st.isActive;
    sync();
    const enter = () => { hover = true; sync(); };
    const leave = () => { hover = false; sync(); };
    el.addEventListener('pointerenter', enter);
    el.addEventListener('pointerleave', leave);
    return () => { el.removeEventListener('pointerenter', enter); el.removeEventListener('pointerleave', leave); };
  });

  return (
    <div className='relative'>
      {/* faint pink glow behind the posts */}
      <div aria-hidden className='pointer-events-none absolute -inset-10' style={{ background: 'radial-gradient(50% 50% at 50% 50%, rgba(255,61,154,0.16), transparent 70%)' }} />
      <div
        ref={ref}
        aria-hidden
        className='relative h-[clamp(420px,72svh,660px)] overflow-hidden rounded-[28px]'
        style={{ WebkitMaskImage: 'linear-gradient(to bottom, transparent, #000 15%, #000 85%, transparent)', maskImage: 'linear-gradient(to bottom, transparent, #000 15%, #000 85%, transparent)' }}
      >
        <div className='grid h-full grid-cols-2 gap-4 md:grid-cols-3'>
          {cols.map((posts, c) => (
            <div key={c} className={`overflow-hidden ${c === 2 ? 'hidden md:block' : ''}`}>
              <div data-track className='flex flex-col will-change-transform'>
                {[0, 1].map((copy) => (
                  <div key={copy} className='flex flex-col gap-4 pb-4' aria-hidden={copy === 1 || undefined}>
                    {posts.map((p) => <Card key={`${copy}-${p.key}`} post={p} />)}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className='relative mt-3 text-[12px] text-[color:var(--text-on-dark-muted)]'>These posts are our self-initiated concept projects, not client reviews.</p>
    </div>
  );
}
