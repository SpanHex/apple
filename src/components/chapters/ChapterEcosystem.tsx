'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EcosystemCanvas } from '@/components/canvas/EcosystemCanvas';
import { SCROLL_DISTANCES } from '@/animations/motionTokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const ECOSYSTEM_NODES = [
  {
    id: 'eco-iphone',
    name: 'iPhone 18 Pro',
    cue: 'Handoff & Continuity Camera',
    src: '/assets/images/iphone/18pro-hero-end.webp',
    posClass: 'md:col-start-1 md:col-end-5 md:row-start-1',
    compact: false,
  },
  {
    id: 'eco-mac',
    name: 'MacBook Pro',
    cue: 'Universal Clipboard & AirDrop',
    src: '/assets/images/mac/pro-tile.webp',
    posClass: 'md:col-start-5 md:col-end-9 md:row-start-1',
    compact: true,
  },
  {
    id: 'eco-ipad',
    name: 'iPad Pro',
    cue: 'Sidecar & Universal Control',
    src: '/assets/images/ipad/pro-hero.webp',
    posClass: 'md:col-start-9 md:col-end-13 md:row-start-1',
    compact: false,
  },
  {
    id: 'eco-watch',
    name: 'Apple Watch Series 12',
    cue: 'Auto Unlock & Precision Finding',
    src: '/assets/images/watch/s12-hero.webp',
    posClass: 'md:col-start-1 md:col-end-4 md:row-start-2',
    compact: false,
  },
  {
    id: 'eco-airpods',
    name: 'AirPods Pro 3',
    cue: 'Automatic Device Switching',
    src: '/assets/images/airpods/pro3-hero.webp',
    posClass: 'md:col-start-4 md:col-end-8 md:row-start-2',
    compact: false,
  },
  {
    id: 'eco-vision',
    name: 'Apple Vision Pro',
    cue: 'Mac Virtual Display',
    src: '/assets/images/vision/vision-hero.webp',
    posClass: 'md:col-start-8 md:col-end-13 md:row-start-2',
    compact: false,
  },
] as const;

export function ChapterEcosystem() {
  const pinRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef(0);
  const nodeRefs = useRef<Array<HTMLDivElement | null>>([]);
  const cueStripRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      progressRef.current = 1;
      return;
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinRef.current,
            start: 'top top',
            end: SCROLL_DISTANCES.ecosystem,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              progressRef.current = self.progress;
            },
          },
        });

        nodeRefs.current.forEach((node, idx) => {
          if (!node) return;
          tl.fromTo(
            node,
            { opacity: 0, yPercent: 18, scale: 0.92 },
            { opacity: 1, yPercent: 0, scale: 1, duration: 0.45, ease: 'power3.out' },
            idx * 0.2
          );
        });

        tl.fromTo(
          cueStripRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' },
          1.2
        );
      });

      return () => mm.revert();
    }, pinRef);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [reducedMotion]);

  return (
    <section
      id="ecosystem"
      data-chapter="7"
      data-theme="light"
      className="relative w-full bg-[#F5F5F7] text-[#1D1D1F]"
    >
      <div
        ref={pinRef}
        className="scene-pin relative flex min-h-screen flex-col justify-between px-[var(--gutter)] pt-[calc(var(--nav-height)+18px)] pb-18"
      >
        <EcosystemCanvas progressRef={progressRef} />

        <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between gap-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="tech-label text-[#86868B]">CHAPTER 07 · THE APPLE ECOSYSTEM</span>
              <h2 className="mt-1 font-display text-[clamp(32px,4.4vw,72px)] font-semibold leading-[0.98] tracking-[-0.038em] text-[#1D1D1F]">
                <span className="line-mask">
                  <span className="line-inner">ONE ECOSYSTEM.</span>
                </span>
                <span className="line-mask">
                  <span className="line-inner">ENDLESS POSSIBILITIES.</span>
                </span>
              </h2>
            </div>

            <div className="max-w-md overflow-hidden rounded-2xl border border-[#E8E8ED] bg-white p-2 shadow-sm">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/images/ecosystem/continuity.webp"
                  alt="Apple Continuity across devices"
                  className="h-16 w-24 shrink-0 rounded-xl object-cover"
                />
                <p className="compact-spec pr-2 text-[#424245]">
                  Every device speaks the same quiet language — Handoff, AirDrop, Universal Control,
                  and Mac Virtual Display.
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Constellation — sequentially revealed across depth */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-12 md:gap-5">
            {ECOSYSTEM_NODES.map((node, idx) => (
              <div
                key={node.id}
                ref={(el) => {
                  nodeRefs.current[idx] = el;
                }}
                className={`${node.posClass} ${
                  reducedMotion ? 'opacity-100' : 'opacity-100 md:opacity-0'
                } group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-black/8 bg-white/92 p-4 shadow-[0_20px_50px_-28px_rgba(29,29,31,0.16)] backdrop-blur-md transition-transform duration-500 hover:-translate-y-1`}
              >
                <div className="flex items-center justify-between gap-2 pb-2">
                  <span className="font-display text-sm font-semibold tracking-tight text-[#1D1D1F]">
                    {node.name}
                  </span>
                  <span className="tech-label text-[#86868B]">0{idx + 1}</span>
                </div>

                <div className="flex h-28 items-center justify-center overflow-hidden rounded-2xl bg-[#FAFAFA] sm:h-32">
                  <img
                    src={node.src}
                    alt={node.name}
                    className={
                      node.compact
                        ? 'max-h-32 w-auto max-w-[280px] object-contain transition-transform duration-500 group-hover:scale-105'
                        : 'h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
                    }
                  />
                </div>

                <p className="tech-label mt-3 text-[#424245]">{node.cue}</p>
              </div>
            ))}
          </div>

          <div
            ref={cueStripRef}
            className="flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-4 text-[#424245]"
          >
            <span className="tech-label">SEAMLESS INTEGRATION</span>
            <span className="compact-spec">
              iPhone · Mac · iPad · Apple Watch · AirPods · Apple Vision Pro
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
