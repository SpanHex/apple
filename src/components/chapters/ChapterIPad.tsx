'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SCROLL_DISTANCES } from '@/animations/motionTokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function ChapterIPad() {
  const pinRef = useRef<HTMLDivElement | null>(null);
  const bgTransitionRef = useRef<HTMLDivElement | null>(null);
  const heroSlateRef = useRef<HTMLDivElement | null>(null);
  const thinEdgeRef = useRef<HTMLDivElement | null>(null);
  const displayScreenRef = useRef<HTMLDivElement | null>(null);
  const pencilLayerRef = useRef<HTMLDivElement | null>(null);
  const workflowLayerRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinRef.current,
            start: 'top top',
            end: SCROLL_DISTANCES.ipad,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (self.isActive) {
                window.dispatchEvent(
                  new CustomEvent('apple-surface-theme', { detail: { dark: self.progress < 0.65 } })
                );
              }
            },
          },
        });

        tl
          // 1. Horizontal iPad Pro arrival
          .fromTo(
            heroSlateRef.current,
            { xPercent: -8, scale: 0.92 },
            { xPercent: 0, scale: 1.06, duration: 0.55, ease: 'none' },
            0
          )
          // 2. Thin side-profile reveal gliding beneath
          .fromTo(
            thinEdgeRef.current,
            { opacity: 0, yPercent: 30, scale: 0.94 },
            { opacity: 1, yPercent: 0, scale: 1, duration: 0.5, ease: 'power3.out' },
            0.35
          )
          // 3. Transition into Ultra Retina XDR display showcase
          .fromTo(
            displayScreenRef.current,
            { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.08 },
            { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.65, ease: 'power3.inOut' },
            0.75
          )
          // 4. Apple Pencil Pro enters via independent floating plane
          .fromTo(
            pencilLayerRef.current,
            { xPercent: 35, yPercent: -12, opacity: 0, rotate: -3 },
            { xPercent: 0, yPercent: 0, opacity: 1, rotate: 0, duration: 0.6, ease: 'power3.out' },
            1.15
          )
          // 5. Studio brightens cleanly for creative iPadOS workflow
          .to(bgTransitionRef.current, { opacity: 1, duration: 0.5, ease: 'none' }, 1.55)
          .to(headerRef.current, { color: '#1D1D1F', duration: 0.45, ease: 'none' }, 1.55)
          .fromTo(
            workflowLayerRef.current,
            { clipPath: 'inset(100% 0% 0% 0%)', scale: 0.98 },
            { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.65, ease: 'power3.out' },
            1.75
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
      id="ipad"
      data-chapter="3"
      data-theme="dark"
      className="relative w-full bg-black text-[#F5F5F7]"
    >
      <div
        ref={pinRef}
        className="scene-pin relative flex min-h-screen flex-col justify-between px-[var(--gutter)] pt-[calc(var(--nav-height)+24px)] pb-18"
      >
        {/* Smooth studio transition surface from black to silver-grey */}
        <div
          ref={bgTransitionRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#F5F5F7] opacity-0"
        />

        <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between gap-6">
          <div ref={headerRef} className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="tech-label block opacity-65">CHAPTER 03 · IPAD PRO</span>
              <h2 className="display-chapter mt-2">
                <span className="line-mask">
                  <span className="line-inner">YOUR IDEAS.</span>
                </span>
                <span className="line-mask">
                  <span className="line-inner">WITHOUT LIMITS.</span>
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-[15px] leading-relaxed opacity-80 sm:text-[17px]">
                A canvas for everything. Ultra Retina XDR clarity, M5 performance, and Apple Pencil
                Pro precision inside Apple’s thinnest Space Black and Silver enclosure.
              </p>
              <a
                href="https://www.apple.com/in/ipad-pro/"
                target="_blank"
                rel="noreferrer"
                className="tech-label mt-3 inline-flex items-center gap-2 opacity-70 transition hover:opacity-100"
              >
                APPLE.COM/IN/IPAD-PRO ↗
              </a>
            </div>
          </div>

          {/* Stage */}
          <div className="relative flex-1 min-h-[430px] sm:min-h-[520px]">
            {/* Initial iPad Pro Hero */}
            <div
              ref={heroSlateRef}
              className="relative h-full min-h-[430px] overflow-hidden rounded-3xl bg-[#050507] shadow-2xl"
            >
              <img
                src="/assets/images/ipad/pro-hero.webp"
                alt="iPad Pro horizontal studio reveal"
                data-prewarm="true"
                className="h-full w-full object-cover"
              />

              {/* Ultra-thin razor edge profile preserved at its true panoramic aspect ratio */}
              <div
                ref={thinEdgeRef}
                className="pointer-events-none absolute inset-x-6 bottom-6 rounded-2xl border border-white/10 bg-black/80 px-6 py-4 backdrop-blur-md"
              >
                <p className="tech-label mb-2 text-[#86868B]">ENCLOSURE PROFILE · SPACE BLACK</p>
                <img
                  src="/assets/images/ipad/pro-design.webp"
                  alt="iPad Pro ultra-thin side profile detail"
                  className="mx-auto h-auto w-full max-w-4xl object-contain"
                />
              </div>
            </div>

            {/* Ultra Retina XDR Display Layer */}
            <div
              ref={displayScreenRef}
              style={
                reducedMotion
                  ? { opacity: 0, pointerEvents: 'none' }
                  : { clipPath: 'inset(100% 0% 0% 0%)' }
              }
              className="absolute inset-0 overflow-hidden rounded-3xl bg-black shadow-2xl"
            >
              <img
                src="/assets/images/ipad/pro-display.webp"
                alt="iPad Pro Ultra Retina XDR display showcase"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Independently Controlled Apple Pencil Pro Layer */}
            <div
              ref={pencilLayerRef}
              className={`${
                reducedMotion ? 'relative mt-6 opacity-100' : 'pointer-events-none absolute right-6 top-6 w-[44%] max-w-md opacity-0'
              } overflow-hidden rounded-2xl border border-white/20 bg-black/85 shadow-2xl backdrop-blur-lg`}
            >
              <img
                src="/assets/images/ipad/pro-pencil-highlight.webp"
                alt="Apple Pencil Pro hovering beside iPad Pro"
                className="aspect-[16/9] w-full object-cover"
              />
              <p className="compact-spec px-4 py-2.5 text-white/85">
                Apple Pencil Pro · Precision barrel roll, squeeze, and haptic response.
              </p>
            </div>

            {/* Creative Workflow & iPadOS Layer */}
            <div
              ref={workflowLayerRef}
              style={reducedMotion ? undefined : { clipPath: 'inset(100% 0% 0% 0%)' }}
              className={`${
                reducedMotion ? 'relative mt-6' : 'absolute inset-0'
              } grid grid-cols-1 gap-4 rounded-3xl bg-white p-4 text-[#1D1D1F] shadow-xl md:grid-cols-12`}
            >
              <div className="overflow-hidden rounded-2xl bg-[#F5F5F7] md:col-span-8">
                <img
                  src="/assets/images/ipad/pro-ipados.webp"
                  alt="Official iPadOS creative workflow interface on iPad Pro"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between gap-4 md:col-span-4">
                <div className="overflow-hidden rounded-2xl bg-[#0B0B0E]">
                  <img
                    src="/assets/images/ipad/pro-pencil-slide.webp"
                    alt="iPad Pro Space Black display and Apple Pencil Pro studio shot"
                    className="aspect-[1/1] w-full object-cover"
                  />
                </div>
                <div className="rounded-2xl bg-[#F5F5F7] p-4">
                  <p className="tech-label text-[#86868B]">OFFICIAL IPADOS WORKFLOW</p>
                  <p className="mt-1.5 text-sm text-[#424245]">
                    True-to-life studio colour and desktop-class apps engineered around touch and
                    Apple Pencil Pro.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
