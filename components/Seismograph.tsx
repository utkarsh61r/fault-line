'use client';

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Why GSAP here instead of Framer Motion:
 * This isn't a one-shot enter/exit transition — it's a perpetual,
 * imperative animation loop (idle noise on 48 SVG points, forever)
 * interrupted on a timer by a sequenced "drift" event (spike in,
 * hold, spike out, swap two label tags). GSAP's timeline/repeat/yoyo
 * primitives and ticker-based `onUpdate` are a better fit for this kind
 * of continuous, imperatively-computed SVG attribute animation than
 * Framer Motion's declarative variant model, which shines more for
 * component enter/exit and layout transitions (used everywhere else
 * on this page).
 */

const WIDTH = 1200;
const HEIGHT = 140;
const MID = 70;
const POINTS = 48;

function buildPoints(fn: (x: number, i: number) => number) {
  const step = WIDTH / (POINTS - 1);
  const pts: string[] = [];
  for (let i = 0; i < POINTS; i++) {
    const x = i * step;
    pts.push(`${x.toFixed(1)},${fn(x, i).toFixed(1)}`);
  }
  return pts.join(' ');
}

export default function Seismograph() {
  const rootRef = useRef<HTMLDivElement>(null);
  const calmRef = useRef<SVGPolylineElement>(null);
  const spikeRef = useRef<SVGPolylineElement>(null);
  const okTagRef = useRef<HTMLSpanElement>(null);
  const driftTagRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const calm = calmRef.current;
    const spike = spikeRef.current;
    if (!calm || !spike) return;

    if (reduceMotion) {
      calm.setAttribute('points', buildPoints(() => MID));
      return;
    }

    const ctx = gsap.context(() => {
      // Idle noise loop: a slow phase drift on a sine wave, running forever.
      const noise = { t: 0 };
      gsap.to(noise, {
        t: Math.PI * 2,
        duration: 6,
        repeat: -1,
        ease: 'none',
        onUpdate: () => {
          calm.setAttribute(
            'points',
            buildPoints((x) => MID + Math.sin((x / WIDTH) * Math.PI * 6 + noise.t) * 2.2)
          );
        },
      });

      // Drift event: fires on a timed loop, spikes the amber line and
      // swaps the "shape stable" tag for the "drift detected" tag.
      const spikeX = WIDTH * 0.62;
      const drift = { intensity: 0 };

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 2.6 });
      tl.call(() => {
        gsap.to(okTagRef.current, { opacity: 0, duration: 0.3 });
        gsap.to(driftTagRef.current, { opacity: 1, duration: 0.3 });
        gsap.to(spike, { opacity: 1, duration: 0.2 });
      })
        .to(drift, {
          intensity: 1,
          duration: 0.55,
          ease: 'power2.out',
          onUpdate: () => {
            spike.setAttribute(
              'points',
              buildPoints((x, i) => {
                const dist = Math.abs(x - spikeX);
                const s = Math.max(0, 1 - dist / 70) ** 2;
                const dir = i % 2 === 0 ? -1 : 1;
                return MID + dir * s * 46 * drift.intensity;
              })
            );
          },
        })
        .to(drift, {
          intensity: 0,
          duration: 0.85,
          ease: 'power2.inOut',
          onUpdate: () => {
            spike.setAttribute(
              'points',
              buildPoints((x, i) => {
                const dist = Math.abs(x - spikeX);
                const s = Math.max(0, 1 - dist / 70) ** 2;
                const dir = i % 2 === 0 ? -1 : 1;
                return MID + dir * s * 46 * drift.intensity;
              })
            );
          },
        })
        .call(() => {
          gsap.to(okTagRef.current, { opacity: 1, duration: 0.4 });
          gsap.to(driftTagRef.current, { opacity: 0, duration: 0.4 });
          gsap.to(spike, { opacity: 0, duration: 0.3 });
        });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative mt-14 h-[140px]">
      <svg className="h-full w-full overflow-visible" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none">
        <line x1="0" y1={MID} x2={WIDTH} y2={MID} stroke="#2A2E3A" strokeWidth="1" />
        <polyline ref={calmRef} className="fill-none stroke-teal" strokeWidth="2" points={`0,${MID} ${WIDTH},${MID}`} />
        <polyline
          ref={spikeRef}
          className="fill-none stroke-amber opacity-0"
          strokeWidth="2"
          points={`0,${MID} ${WIDTH},${MID}`}
        />
      </svg>

      <span
        ref={okTagRef}
        className="absolute left-0 top-2 rounded-md bg-teal-dim px-2.5 py-1 font-mono text-[0.76rem] text-teal"
      >
        200 OK · shape stable
      </span>
      <span
        ref={driftTagRef}
        className="absolute right-0 top-2 rounded-md bg-amber-dim px-2.5 py-1 font-mono text-[0.76rem] text-amber opacity-0"
      >
        drift detected · user.phone: string → null
      </span>
    </div>
  );
}
