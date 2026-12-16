'use client';

import { useState } from 'react';
import Link from 'next/link';
import './projectFeed.css';
import { projectPosts, type ProjectPost } from '@/lib/projectPosts';

// Endless feed of Instagram-style project posts, two columns (column 1 up, column 2 down). Pure CSS animation (transform only).
// Posts come from src/lib/projectPosts.ts. Scroll speeds, feed size and colours: src/components/sf/projectFeed.css.
const col1 = projectPosts.filter((_, i) => i % 2 === 0);
const col2 = projectPosts.filter((_, i) => i % 2 === 1);
const HUES = [0, -18, 22, -30, 12, -8, 30, -24, 16, -12];

const icon = (d: string) => <svg aria-hidden viewBox='0 0 24 24'><path d={d} /></svg>;
const HEART = 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z';
const COMMENT = 'M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z';
const REPEAT = 'M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3';
const SEND = 'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z';
const BOOKMARK = 'M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z';

function Media({ post, hue }: { post: ProjectPost; hue: number }) {
  const alt = `${post.name} website preview`;
  return (
    <div className='pf-media' style={{ aspectRatio: post.ratio.replace('/', ' / ') }}>
      {post.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={post.image} alt={alt} loading='lazy' decoding='async' />
      ) : post.bg && post.screenshot ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className='pf-bg' src={post.bg} alt='' loading='lazy' decoding='async' />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className='pf-shot' src={post.screenshot} alt={alt} loading='lazy' decoding='async' />
        </>
      ) : (
        <div className='pf-ph' style={{ ['--h' as string]: hue }} role='img' aria-label={`${post.name} website preview (image coming soon)`}>
          <div className='pf-win' aria-hidden>
            <div className='pf-win-bar'><i /><i /><i /></div>
            <b /><b /><b /><b />
          </div>
        </div>
      )}
    </div>
  );
}

function Card({ post, hue, copy, liked, onLike }: { post: ProjectPost; hue: number; copy: number; liked: boolean; onLike: () => void }) {
  const dup = copy === 1;
  const href = post.url || '/work';
  const external = /^https?:/.test(href);
  const view = external
    ? <a className='pf-view' href={href} target='_blank' rel='noopener noreferrer' tabIndex={dup ? -1 : undefined}>View<span className='sr-only'> {post.name}</span></a>
    : <Link className='pf-view' href={href} tabIndex={dup ? -1 : undefined}>View<span className='sr-only'> {post.name}</span></Link>;
  return (
    <article className='pf-card'>
      <div className='pf-head'>
        <div className='pf-who'>
          {post.avatar
            // eslint-disable-next-line @next/next/no-img-element
            ? <span className='pf-avatar'><img src={post.avatar} alt='' loading='lazy' decoding='async' /></span>
            : <span aria-hidden className='pf-avatar' style={{ background: `hsl(${290 + hue * 2} 55% 42%)` }}>{post.name.charAt(0)}</span>}
          <span className='pf-handle'>{post.handle}</span>
        </div>
        {view}
      </div>
      <Media post={post} hue={hue} />
      <div className='pf-actions'>
        <div className='pf-icons'>
          <button type='button' className='pf-heart' aria-pressed={liked} aria-label={`Like ${post.name}`} tabIndex={dup ? -1 : undefined} onClick={onLike}>{icon(HEART)}</button>
          {icon(COMMENT)}{icon(REPEAT)}{icon(SEND)}
        </div>
        {icon(BOOKMARK)}
      </div>
      <div className='pf-text'>
        <p className='pf-name'>{post.name}</p>
        <p className='pf-cat'>{post.category}</p>
      </div>
    </article>
  );
}

export default function ProjectFeed() {
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const toggle = (h: string) => setLiked((s) => ({ ...s, [h]: !s[h] }));

  const column = (posts: ProjectPost[], n: 1 | 2) => (
    <div className={`pf-col pf-col--${n}`}>
      <div className='pf-track'>
        {[0, 1].map((copy) => (
          <div key={copy} className={copy === 1 ? 'pf-copy2' : undefined} aria-hidden={copy === 1 || undefined}>
            {posts.map((p) => (
              <Card key={`${copy}-${p.handle}`} post={p} hue={HUES[projectPosts.indexOf(p) % HUES.length]} copy={copy} liked={!!liked[p.handle]} onLike={() => toggle(p.handle)} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className='pf-feedwrap'>
      <div aria-hidden className='pf-glow' />
      <div className='pf-viewport' role='region' aria-label='Selected projects'>
        {column(col1, 1)}
        {column(col2, 2)}
      </div>
      <p className='pf-note'>Selected projects and concepts.</p>
    </div>
  );
}
