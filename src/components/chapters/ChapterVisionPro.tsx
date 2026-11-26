'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AmbientLightCanvas } from '@/components/canvas/AmbientLightCanvas';
import { SCROLL_DISTANCES } from '@/animations/motionTokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function ChapterVisionPro() {
  const pinRef = useRef<HTMLDivElement | null>(null);
  const headsetRef = useRef<HTMLDivElement | null>(null);
  const detailsRef = useRef<HTMLDivElement | null>(null);
  const windowLeftRef = useRef<HTMLDivElement | null>(null);
  const windowCenterRef = useRef<HTMLDivElement | null>(null);
  const windowRightRef = useRef<HTMLDivElement | null>(null);
  const expandVeilRef = useRef<HTMLDivElement | null>(null);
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
            end: SCROLL_DISTANCES.visionPro,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
        });

        tl
          // 0-20% -> 20-40%: minimal arrival -> headset expands
          .fromTo(
            headsetRef.current,
            { scale: 0.88, yPercent: 6 },
            { scale: 1.12, yPercent: -2, duration: 0.8, ease: 'none' },
            0
          )
          // 40-60%: physical construction details emerge
          .fromTo(
            detailsRef.current,
            { opacity: 0, yPercent: 14 },
            { opacity: 1, yPercent: 0, duration: 0.5, ease: 'power3.out' },
            0.75
          )
          .to(detailsRef.current, { opacity: 0, yPercent: -8, duration: 0.35, ease: 'none' }, 1.35)
          // 60-75%: spatial visionOS planes emerge around headset
          .fromTo(
            windowLeftRef.current,
            { opacity: 0, xPercent: -22, yPercent: 18, scale: 0.88 },
            { opacity: 1, xPercent: 0, yPercent: 0, scale: 1, duration: 0.65, ease: 'power3.out' },
            1.25
          )
          .fromTo(
            windowCenterRef.current,
            { opacity: 0, yPercent: 26, scale: 0.9 },
            { opacity: 1, yPercent: 0, scale: 1, duration: 0.65, ease: 'power3.out' },
            1.32
          )
          .fromTo(
            windowRightRef.current,
            { opacity: 0, xPercent: 22, yPercent: 18, scale: 0.88 },
            { opacity: 1, xPercent: 0, yPercent: 0, scale: 1, duration: 0.65, ease: 'power3.out' },
            1.4
          )
          // 75-90%: independent layered 2D depth divergence
          .to(windowLeftRef.current, { xPercent: -10, yPercent: -6, scale: 1.04, duration: 0.5, ease: 'none' }, 1.9)
          .to(windowRightRef.current, { xPercent: 10, yPercent: -8, scale: 1.04, duration: 0.5, ease: 'none' }, 1.9)
          .to(windowCenterRef.current, { yPercent: -10, scale: 1.08, duration: 0.5, ease: 'none' }, 1.9)
          // 90-100%: spatial transition into Ecosystem
          .to(expandVeilRef.current, { opacity: 1, duration: 0.35, ease: 'none' }, 2.35);
      });

      return () => mm.revert();
    }, pinRef);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [reducedMotion]);

  return (
    <section id="vision" data-chapter="6" data-theme="light" className="relative w-full bg-[#FAFAFA] text-[#1D1D1F]">
      <div
        ref={pinRef}
        className="scene-pin relative flex min-h-screen flex-col justify-between px-[var(--gutter)] pt-[calc(var(--nav-height)+24px)] pb-18"
      >
        <AmbientLightCanvas mode="spatial" />

        <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between gap-5">
          <div className="relative z-30 flex shrink-0 flex-wrap items-end justify-between gap-6">
            <div>
              <span className="tech-label text-[#86868B]">CHAPTER 06 · APPLE VISION PRO</span>
              <h2 className="display-chapter mt-2 text-[#1D1D1F]">
                <span className="line-mask">
                  <span className="line-inner">BEYOND THE SCREEN.</span>
                </span>
              </h2>
            </div>
            <div className="max-w-md">
              <p className="text-[15px] leading-relaxed text-[#424245] sm:text-[17px]">
                Powered by M5 and paired with the comfortable Dual Knit Band, visionOS blends
                spatial video, Environments, and Mac Virtual Display into your room.
              </p>
              <a
                href="https://www.apple.com/apple-vision-pro/"
                target="_blank"
                rel="noreferrer"
                className="tech-label mt-3 inline-flex items-center gap-2 text-[#424245] transition hover:text-black"
              >
                APPLE.COM/APPLE-VISION-PRO ↗
              </a>
            </div>
          </div>

          {/* 2D Spatial Parallax Composition */}
          <div className="relative h-[54vh] min-h-[380px] max-h-[540px] w-full">
            <div
              ref={headsetRef}
              className="relative mx-auto flex h-full max-w-4xl items-center justify-center overflow-hidden rounded-3xl bg-white shadow-[0_36px_100px_-32px_rgba(29,29,31,0.18)]"
            >
              <img
                src="/assets/images/vision/vision-hero.webp"
                alt="Apple Vision Pro with M5 and Dual Knit Band"
                data-prewarm="true"
                className="h-full w-full object-cover object-top"
              />
            </div>

            {/* 40-60%: Physical Construction Details */}
            <div
              ref={detailsRef}
              className={`${
                reducedMotion ? 'relative mt-6 opacity-100' : 'pointer-events-none absolute inset-x-4 bottom-6 opacity-0'
              } grid grid-cols-1 gap-4 md:grid-cols-3`}
            >
              <figure className="overflow-hidden rounded-2xl border border-black/10 bg-white/90 p-2 backdrop-blur-xl shadow-lg">
                <img
                  src="/assets/images/vision/vision-dual-knit.webp"
                  alt="Dual Knit Band precision textile weave"
                  className="aspect-[16/10] w-full rounded-xl object-cover"
                />
                <figcaption className="compact-spec px-3 py-2 text-[#424245]">
                  Dual Knit Band · Breathable counterbalanced comfort.
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-2xl border border-black/10 bg-white/90 p-2 backdrop-blur-xl shadow-lg">
                <img
                  src="/assets/images/vision/vision-crown.webp"
                  alt="Apple Vision Pro Digital Crown and Top Button"
                  className="aspect-[16/10] w-full rounded-xl object-cover"
                />
                <figcaption className="compact-spec px-3 py-2 text-[#424245]">
                  Digital Crown · Dial precisely between reality and Environments.
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-2xl border border-black/10 bg-white/90 p-2 backdrop-blur-xl shadow-lg">
                <img
                  src="/assets/images/vision/vision-displays.webp"
                  alt="Custom micro-OLED spatial displays"
                  className="aspect-[16/10] w-full rounded-xl object-cover"
                />
                <figcaption className="compact-spec px-3 py-2 text-[#424245]">
                  Micro-OLED optical stack engineered for razor-sharp text.
                </figcaption>
              </figure>
            </div>

            {/* 60-90%: Layered 2D Floating visionOS Spatial Planes */}
            <div
              className={`${
                reducedMotion
                  ? 'relative mt-6 grid grid-cols-1 gap-4 md:grid-cols-3'
                  : 'pointer-events-none absolute inset-0 grid grid-cols-1 gap-4 p-2 md:grid-cols-3 md:items-center'
              }`}
            >
              <figure
                ref={windowLeftRef}
                className={`${
                  reducedMotion ? 'opacity-100' : 'opacity-0'
                } overflow-hidden rounded-2xl border border-white/60 bg-white/80 p-2 shadow-2xl backdrop-blur-xl`}
              >
                <img
                  src="/assets/images/vision/vision-environments.webp"
                  alt="visionOS immersive Environments"
                  className="aspect-[16/10] w-full rounded-xl object-cover"
                />
                <figcaption className="tech-label px-3 py-2 text-[#424245]">
                  VISIONOS ENVIRONMENTS
                </figcaption>
              </figure>

              <figure
                ref={windowCenterRef}
                className={`${
                  reducedMotion ? 'opacity-100' : 'opacity-0'
                } overflow-hidden rounded-2xl border border-white/60 bg-white/85 p-2 shadow-2xl backdrop-blur-xl md:-translate-y-6`}
              >
                <img
                  src="/assets/images/vision/vision-mac-display.webp"
                  alt="Mac Virtual Display in spatial computing"
                  className="aspect-[16/10] w-full rounded-xl object-cover"
                />
                <figcaption className="tech-label px-3 py-2 text-[#424245]">
                  MAC VIRTUAL DISPLAY
                </figcaption>
              </figure>

              <figure
                ref={windowRightRef}
                className={`${
                  reducedMotion ? 'opacity-100' : 'opacity-0'
                } overflow-hidden rounded-2xl border border-white/60 bg-white/85 p-2 shadow-2xl backdrop-blur-xl`}
              >
                <img
                  src="/assets/images/vision/vision-spatial-video.webp"
                  alt="Spatial video captured on iPhone for playback on Apple Vision Pro"
                  className="aspect-[16/10] w-full rounded-xl object-cover"
                />
                <figcaption className="tech-label px-3 py-2 text-[#424245]">
                  SPATIAL VIDEO · CAPTURED ON IPHONE
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        <div
          ref={expandVeilRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 bg-[#F5F5F7] opacity-0"
        />
      </div>
    </section>
  );
}
