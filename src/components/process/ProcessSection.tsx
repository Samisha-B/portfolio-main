'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { processIntro, processStages } from '@/lib/processContent';
import { processTokens as T, springEase } from '@/lib/processTokens';
import { GlassPanel, type PanelData } from './GlassPanel';
import { ClipDefs, Rail, RailSegment } from './RailAndClips';

const pad = (n: number) => String(n).padStart(2, '0');
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

// Vertical layout is derived from the viewport height, not fixed pixels: the rail sits at clamp(72px, 10vh, 112px) and the cards hang 28px below it.
const RAIL_TOP = 'clamp(72px, 10vh, 112px)';
const TRACK_TOP = `calc(${RAIL_TOP} + 28px)`;
const CARD_H = 620; // tallest card (06 or 07) at full size, in px
const PAGER_H = 96; // space reserved at the bottom for the tag and arrows

// Section-wide CSS: glass material and the illustration micro-animations (pa-*).
const css = `
.pg{position:relative;border-radius:16px;background:linear-gradient(160deg,rgba(255,255,255,.84),rgba(255,255,255,.55));
  box-shadow:inset 1px 1px 0 rgba(255,255,255,.95),inset -1px -1px 0 rgb(var(--c-glow)/.18),inset 0 0 6px rgba(255,255,255,.7),0 2px 4px rgb(26 13 38/.10),24px 32px 60px rgb(58 22 115/.14);
  transition:box-shadow .6s ease;overflow:hidden}
.pg[data-near='true']{background:linear-gradient(160deg,rgba(255,255,255,.72),rgba(255,255,255,.38));-webkit-backdrop-filter:blur(14px) saturate(1.2);backdrop-filter:blur(14px) saturate(1.2)}
[data-panel][data-active='true'] .pg{box-shadow:inset 1px 1px 0 rgba(255,255,255,.95),inset -1px -1px 0 rgb(var(--c-glow)/.22),inset 0 0 6px rgba(255,255,255,.7),0 2px 4px rgb(26 13 38/.12),30px 44px 84px rgb(58 22 115/.22)}
.pg::before{content:'';position:absolute;inset:0;pointer-events:none;opacity:.03;mix-blend-mode:multiply;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}
.pg::after{content:'';position:absolute;inset:0;pointer-events:none;border-radius:inherit;background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.2) 48%,transparent 60%);transform:translateX(calc(var(--sheen,0%) + var(--sx,0%)))}
.pg-hole{position:absolute;z-index:1;width:9px;height:9px;border-radius:50%;background:radial-gradient(circle at 35% 30%,rgb(var(--c-ink)/.55),rgb(var(--c-ink)/.18));box-shadow:inset 0 1px 1px rgba(0,0,0,.35),0 1px 0 rgba(255,255,255,.9)}
.pg-win{background:linear-gradient(160deg,rgba(255,255,255,.7),rgba(255,255,255,.35));border:1px solid rgb(var(--c-royal)/.2);box-shadow:inset 0 0 8px rgba(255,255,255,.7)}
.pg-reg{position:absolute;font-size:11px;line-height:1;color:rgb(var(--c-royal)/.55)}
.pg-meta{font-size:10.5px;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:rgb(var(--c-royal)/.85);font-feature-settings:'ss01','cv11';font-variant-numeric:tabular-nums}
.pg-cta{position:relative;border-radius:999px;padding:12px 22px;font-size:12px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:rgb(var(--c-ink));background:linear-gradient(rgba(255,255,255,.7),rgba(255,255,255,.7)) padding-box,linear-gradient(90deg,var(--color-hot),var(--color-royal)) border-box;border:1.5px solid transparent;box-shadow:inset 0 0 14px rgb(var(--c-hot)/.18);overflow:hidden}
.pg-cta::after{content:'';position:absolute;inset:0;background:linear-gradient(110deg,transparent 38%,rgba(255,255,255,.7) 50%,transparent 62%);transform:translateX(-140%);transition:transform .9s cubic-bezier(.76,0,.24,1)}
.pg-cta:hover::after,.pg-cta:focus-visible::after{transform:translateX(140%)}
.pg-cta:hover{box-shadow:inset 0 0 18px rgb(var(--c-hot)/.3),0 8px 24px -10px rgb(var(--c-hot)/.5)}

/* List lines fade in as whole lines (never a half-written word). */
[data-enh] .pg-li{opacity:0;transform:translateY(6px)}
[data-enh] [data-active='true'] .pg-li{animation:pa-fade .6s cubic-bezier(.22,1,.36,1) forwards;animation-delay:calc(var(--i,0) * .06s + .2s)}
@keyframes pa-fade{to{opacity:1;transform:none}}
.pa-draw{stroke-dasharray:1;stroke-dashoffset:0}
[data-enh] .pa-draw{stroke-dashoffset:1;transform:scaleX(0)}
svg.pa-draw,path.pa-draw,polyline.pa-draw{transform:none}
[data-enh] [data-active='true'] .pa-draw{animation:pa-draw 1.4s cubic-bezier(.22,1,.36,1) forwards;animation-delay:var(--d,0s)}
@keyframes pa-draw{to{stroke-dashoffset:0;transform:scaleX(1)}}
.pa-pop,.pa-rise,.pa-pulse{transform-box:fill-box;transform-origin:center}
.pa-rise{transform-origin:50% 100%}
[data-enh] .pa-pop{transform:scale(0)}
[data-enh] [data-active='true'] .pa-pop{animation:pa-pop .6s cubic-bezier(.34,1.56,.64,1) forwards;animation-delay:var(--d,0s)}
@keyframes pa-pop{to{transform:scale(1)}}
[data-enh] .pa-rise{transform:scaleY(0)}
[data-enh] [data-active='true'] .pa-rise{animation:pa-rise .8s cubic-bezier(.22,1,.36,1) forwards;animation-delay:var(--d,0s)}
@keyframes pa-rise{to{transform:scaleY(1)}}
[data-active='true'] .pa-pulse{animation:pa-pulse 2.4s ease-in-out infinite}
@keyframes pa-pulse{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.7);opacity:.55}}
[data-active='true'] .pa-sweep{animation:pa-sweep 3.4s ease-in-out infinite alternate}
@keyframes pa-sweep{from{transform:translateX(-70px)}to{transform:translateX(30px)}}
.pa-beat{stroke-dasharray:.35 1}
[data-active='true'] .pa-beat{animation:pa-beat 2.6s linear infinite}
@keyframes pa-beat{from{stroke-dashoffset:1}to{stroke-dashoffset:-.35}}
.pa-steam{opacity:0}
[data-active='true'] .pa-steam{animation:pa-steam 3s ease-in-out infinite;animation-delay:var(--d,0s)}
@keyframes pa-steam{0%{transform:translateY(4px);opacity:0}40%{opacity:.8}100%{transform:translateY(-10px);opacity:0}}
[data-active='true'] .pa-blink{animation:pa-blink 1.1s steps(1) infinite}
@keyframes pa-blink{50%{opacity:0}}
.pt-roll{display:inline-block;animation:pt-roll .5s cubic-bezier(.22,1,.36,1)}
@keyframes pt-roll{from{transform:translateY(70%);opacity:0}to{transform:none;opacity:1}}
@media (prefers-reduced-motion:reduce){.pa-beat,.pa-steam,.pa-pulse,.pa-sweep,.pa-blink{animation:none!important}.pg::after{display:none}}
`;

function Roll({ value }: { value: string }) {
  return <span key={value} className='pt-roll'>{value}</span>;
}

export default function ProcessSection() {
  const ref = useRef<HTMLElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [pin, setPin] = useState(false);
  const [active, setActive] = useState(0);
  const [fit, setFit] = useState(1);

  const data: PanelData[] = useMemo(() => [
    { n: processIntro.n, label: processIntro.heading, title: processIntro.heading, items: processIntro.lines },
    ...processStages.map((s, i, a) => ({ n: s.n, label: s.label, title: s.title, items: s.items, groups: s.groups, deliverable: s.deliverable, last: i === a.length - 1 })),
  ], []);
  const N = data.length;

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
    const f = () => setPin(mq.matches);
    f();
    mq.addEventListener('change', f);
    return () => mq.removeEventListener('change', f);
  }, []);

  // Scale the whole rail-and-cards group so the tallest card always fits above the pager (never below 0.6).
  useEffect(() => {
    if (!pin) return;
    const calc = () => {
      const vh = window.innerHeight;
      const top = clamp(vh * 0.1, 72, 112) + 28;
      setFit(clamp((vh - top - PAGER_H) / CARD_H, 0.6, 1));
    };
    calc();
    window.addEventListener('resize', calc);
    return () => window.removeEventListener('resize', calc);
  }, [pin]);

  // PINNED SCENE: the section pins for about 380vh and the track of eight panels slides along the fixed rail.
  useEffect(() => {
    if (!pin) { setActive(0); return; }
    gsap.registerPlugin(ScrollTrigger);
    const el = ref.current;
    if (!el) return;
    const step = T.panel.w + T.panel.gap;
    const travel = (N - 1) * step;
    const springFn = springEase();
    const q = <E extends HTMLElement>(s: string) => el.querySelector<E>(s);
    const qa = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s));
    const track = q('[data-track]');
    const beam = q('[data-beam]');
    const refl = q('[data-refl]');
    const prog = q('[data-prog]');
    const panels = qa('[data-pos]');
    const swings = qa('[data-swing]');
    const cables = qa('[data-cable]');
    if (!track) return;
    let cur = -1;
    const state = { p: 0 };

    const ctx = gsap.context(() => {
      // ANIMATION: scrubbed timeline. Depth of field, parallax layers, sheen, progress and the active step are all driven from here.
      const render = () => {
        const pos = state.p * (N - 1);
        track.style.transform = `translate3d(${-pos * step}px,0,0)`;
        panels.forEach((n, i) => {
          const d = i - pos;
          const a = Math.min(1, Math.abs(d));
          const sc = T.focus.scale - a * (T.focus.scale - T.neighbour.scale);
          const op = 1 - a * (1 - T.neighbour.opacity);
          const bl = a * T.neighbour.blur;
          const ry = -Math.sign(d) * T.neighbour.rotateY * a;
          n.style.transform = `scale(${sc.toFixed(3)}) rotateY(${ry.toFixed(2)}deg)`;
          n.style.opacity = op.toFixed(2);
          n.style.filter = bl > 0.05 ? `blur(${bl.toFixed(2)}px)` : 'none';
          n.style.setProperty('--sheen', `${(d * 35).toFixed(1)}%`);
          n.style.setProperty('--ill', `${(d * T.parallax.ill).toFixed(2)}`);
        });
        const moved = state.p * travel;
        if (beam) beam.style.transform = `translate3d(${-moved * T.parallax.beam}px,0,0)`;
        if (refl) refl.style.transform = `translate3d(${(moved * T.parallax.rail) % (window.innerWidth + 600)}px,0,0)`;
        if (prog) prog.style.transform = `scaleX(${state.p.toFixed(4)})`;
        const c = Math.round(pos);
        if (c !== cur) {
          const dir = cur === -1 ? 0 : Math.sign(c - cur);
          cur = c;
          setActive(c);
          const v = Math.abs(stRef.current?.getVelocity() ?? 0);
          const amp = clamp(v / 500, T.swing.min, T.swing.max) * (dir || 1);
          // ANIMATION: swing around the clip line and settle with a damped spring; the cables sway with it.
          if (swings[c]) gsap.fromTo(swings[c], { rotation: amp }, { rotation: 0, duration: T.spring.duration, ease: springFn, overwrite: 'auto' });
          cables.forEach((cb) => gsap.fromTo(cb, { skewX: amp * 2.2, y: 0 }, { skewX: 0, duration: T.spring.duration, ease: springFn, overwrite: 'auto' }));
        }
      };
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top top', end: T.pin, pin: true, scrub: 0.8, anticipatePin: 1, invalidateOnRefresh: true, snap: { snapTo: 1 / (N - 1), duration: { min: 0.25, max: 0.7 }, ease: 'power2.inOut' } },
      });
      tl.to(state, { p: 1, ease: 'none', duration: 1, onUpdate: render });
      stRef.current = tl.scrollTrigger ?? null;
      render();
    }, el);

    // Cursor: the active panel tilts up to +-4deg toward the pointer and the sheen follows. Fine pointers only.
    const stage = q('[data-stage]');
    const cleanups: Array<() => void> = [];
    if (stage && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const mv = (e: PointerEvent) => {
        const t = el.querySelector<HTMLElement>('[data-panel][data-active="true"] [data-tilt]');
        if (!t) return;
        const r = t.getBoundingClientRect();
        const px = clamp((e.clientX - r.left) / r.width - 0.5, -0.8, 0.8);
        const py = clamp((e.clientY - r.top) / r.height - 0.5, -0.8, 0.8);
        gsap.to(t, { rotateY: px * T.tiltMax * 2, rotateX: -py * T.tiltMax * 2, transformPerspective: 900, duration: 0.6, ease: 'power3.out', overwrite: 'auto' });
        t.style.setProperty('--sx', `${(px * 24).toFixed(1)}%`);
      };
      stage.addEventListener('pointermove', mv);
      cleanups.push(() => stage.removeEventListener('pointermove', mv));
    }

    // Drag and swipe: horizontal pointer movement scrolls the pinned timeline.
    if (stage) {
      let down = false;
      let lx = 0;
      const pd = (e: PointerEvent) => { if ((e.target as HTMLElement).closest('a,button')) return; down = true; lx = e.clientX; };
      const pm = (e: PointerEvent) => {
        if (!down) return;
        const st = stRef.current;
        if (!st) return;
        const k = (st.end - st.start) / travel;
        window.scrollBy(0, -(e.clientX - lx) * k);
        lx = e.clientX;
      };
      const pu = () => { down = false; };
      stage.addEventListener('pointerdown', pd);
      window.addEventListener('pointermove', pm);
      window.addEventListener('pointerup', pu);
      cleanups.push(() => { stage.removeEventListener('pointerdown', pd); window.removeEventListener('pointermove', pm); window.removeEventListener('pointerup', pu); });
    }

    return () => {
      cleanups.forEach((f) => f());
      ctx.revert();
      stRef.current = null;
      [track, beam, refl, prog, ...panels].forEach((n) => n?.removeAttribute('style'));
    };
  }, [pin, N]);

  // Mobile and reduced motion: each panel swings in once on reveal (spring), unless motion is reduced.
  useEffect(() => {
    if (pin) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      el.querySelectorAll<HTMLElement>('[data-panel]').forEach((li) => {
        const sw = li.querySelector<HTMLElement>('[data-swing]');
        if (!sw) return;
        gsap.from(sw, { rotation: -4, opacity: 0, y: 30, transformOrigin: '50% 0%', duration: T.spring.duration, ease: springEase(), scrollTrigger: { trigger: li, start: 'top 88%', once: true } });
      });
    }, el);
    return () => ctx.revert();
  }, [pin]);

  const goTo = (i: number) => {
    const st = stRef.current;
    if (!st) return;
    window.scrollTo({ top: st.start + (clamp(i, 0, N - 1) / (N - 1)) * (st.end - st.start) });
  };

  useEffect(() => {
    if (!pin) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      if (/INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement).tagName)) return;
      if (!stRef.current?.isActive) return;
      e.preventDefault();
      goTo(active + (e.key === 'ArrowRight' ? 1 : -1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pin, active]);

  const lo = clamp(active - 1, 0, N - 3);
  const range = `${pad(lo + 1)} \u2013 ${pad(lo + 3)} / ${pad(N)}`;

  return (
    <section ref={ref} id='process' data-theme='light' data-no-grid data-enh={pin ? '' : undefined} aria-label='Our process' className={`paper relative overflow-hidden ${pin ? 'h-screen' : 'py-24'}`} style={{ background: `linear-gradient(180deg, ${T.wall.from}, ${T.wall.to})` }}>
      <style>{css}</style>
      <ClipDefs />
      <h2 className='sr-only'>Our process, step by step</h2>

      {/* Wall: a soft diagonal light beam (parallax 0.4x). No seams or screw dots, so nothing doubles the site grid. */}
      <div aria-hidden className='pointer-events-none absolute inset-0 overflow-hidden'>
        <div data-beam className='absolute inset-y-0 left-0' style={{ width: 'calc(100% + 1400px)', background: 'linear-gradient(115deg, rgba(255,255,255,.9), transparent 45%)' }} />
      </div>

      {pin ? (
        <>
          <div className='pointer-events-none absolute inset-x-0' style={{ top: RAIL_TOP }}><Rail top={0} /></div>
          <span aria-hidden data-prog className='absolute inset-x-0 z-[6] h-[2px] origin-left scale-x-0 bg-hot' style={{ top: `calc(${RAIL_TOP} + 12px)` }} />
          <div data-stage data-cursor='drag' className='absolute inset-0 select-none' style={{ touchAction: 'pan-y' }}>
            {/* Scaled about the viewport centre so the active card stays centred while the group shrinks to fit short screens. */}
            <div className='absolute inset-0' style={{ transform: `scale(${fit.toFixed(3)})`, transformOrigin: `50vw ${TRACK_TOP}` }}>
              <ol data-track className='absolute left-0 flex will-change-transform' style={{ top: TRACK_TOP, gap: T.panel.gap, paddingLeft: `calc(50vw - ${T.panel.w / 2}px)` }}>
                {data.map((d, i) => (
                  <GlassPanel key={d.n} data={d} index={i} total={N} active={active === i} near={Math.abs(active - i) <= 1} pin onFocus={() => goTo(i)} />
                ))}
              </ol>
            </div>
          </div>

          {/* Anodised tag with odometer roll, step buttons and progress */}
          <div className='absolute bottom-6 left-6 z-10 flex items-center gap-3 md:left-16'>
            <button type='button' onClick={() => goTo(active - 1)} aria-label='Previous step' className='flex h-10 w-10 items-center justify-center rounded-full border border-royal/40 text-lg text-royal transition-colors hover:bg-royal hover:text-peach'>‹</button>
            <div className='rounded-[6px] px-5 py-2 text-[12px] font-medium tracking-[0.18em] text-ink [font-variant-numeric:tabular-nums]' style={{ background: `linear-gradient(135deg, ${T.metal.hi}, ${T.metal.mid} 55%, ${T.metal.lo})`, boxShadow: 'inset 1px 1px 0 rgba(255,255,255,.9), inset -1px -1px 0 rgba(0,0,0,.25), 0 6px 14px -6px rgb(var(--c-ink) / .4)' }} aria-live='polite'>
              <Roll value={range} />
            </div>
            <button type='button' onClick={() => goTo(active + 1)} aria-label='Next step' className='flex h-10 w-10 items-center justify-center rounded-full border border-royal/40 text-lg text-royal transition-colors hover:bg-royal hover:text-peach'>›</button>
          </div>
        </>
      ) : (
        <ol className='relative mx-auto flex w-[88%] max-w-[420px] flex-col gap-16'>
          {data.map((d, i) => (
            <div key={d.n} className='relative pt-4'>
              <RailSegment />
              <div className='relative -mt-1'>
                <GlassPanel data={d} index={i} total={N} active near={false} pin={false} />
              </div>
            </div>
          ))}
        </ol>
      )}
    </section>
  );
}
