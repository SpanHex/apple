'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AmbientLightCanvas } from '@/components/canvas/AmbientLightCanvas';
import { SCROLL_DISTANCES } from '@/animations/motionTokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface PreludeHeroProps {
  ready: boolean;
}

export function PreludeHero({ ready }: PreludeHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const heroImageWrapRef = useRef<HTMLDivElement | null>(null);
  const heroShadowRef = useRef<HTMLDivElement | null>(null);
  const lineOneRef = useRef<HTMLSpanElement | null>(null);
  const lineTwoRef = useRef<HTMLSpanElement | null>(null);
  const subRef = useRef<HTMLParagraphElement | null>(null);
  const cueRef = useRef<HTMLDivElement | null>(null);
  const maskRevealRef = useRef<HTMLDivElement | null>(null);
  const veilRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!ready || reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo(
        '.prelude-line-enter',
        { yPercent: 112, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.09,
          ease: 'power4.out',
        },
        0.05
      )
        .fromTo(
          heroImageWrapRef.current,
          { opacity: 0, scale: 0.94, y: 20 },
          { opacity: 1, scale: 1, y: 0, duration: 1.25, ease: 'expo.out' },
          0.12
        )
        .fromTo(
          [subRef.current, cueRef.current],
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.85, stagger: 0.12, ease: 'power3.out' },
          0.38
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: SCROLL_DISTANCES.prelude,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              progressRef.current = self.progress;
            },
          },
        });

        tl.to(cueRef.current, { opacity: 0, y: 12, duration: 0.25, ease: 'none' }, 0)
          .to(subRef.current, { opacity: 0, y: -14, duration: 0.35, ease: 'none' }, 0.05)
          .to(
            heroImageWrapRef.current,
            { scale: 1.18, yPercent: -6, duration: 1.1, ease: 'none' },
            0
          )
          .to(
            heroShadowRef.current,
            { scaleX: 1.32, xPercent: 8, opacity: 0.22, duration: 1.1, ease: 'none' },
            0
          )
          .to(
            lineOneRef.current,
            { xPercent: -14, opacity: 0.08, duration: 0.9, ease: 'none' },
            0.22
          )
          .to(
            lineTwoRef.current,
            { xPercent: 14, opacity: 0.08, duration: 0.9, ease: 'none' },
            0.22
          )
          .fromTo(
            maskRevealRef.current,
            { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.06 },
            { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.9, ease: 'power3.inOut' },
            0.95
          )
          .to(veilRef.current, { opacity: 1, duration: 0.35, ease: 'none' }, 1.75);
      });

      mm.add('(max-width: 767px)', () => {
        gsap.to(heroImageWrapRef.current, {
          scale: 1.06,
          yPercent: -3,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      return () => mm.revert();
    }, sectionRef);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="prelude"
      data-chapter="0"
      data-theme="light"
      className="scene-pin relative flex min-h-screen flex-col justify-between bg-[#F5F5F7] pt-[calc(var(--nav-height)+18px)] pb-16 text-[#1D1D1F]"
    >
      <AmbientLightCanvas mode="studio" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-[var(--gutter)]">
        <div className="flex items-center justify-between pt-1">
          <span className="tech-label text-[#86868B]">00 · PRELUDE</span>
          <span className="tech-label text-[#86868B]">DESIGNED IN CALIFORNIA</span>
        </div>

        <div className="relative my-auto flex flex-col items-center justify-center py-4">
          <h1 className="display-hero relative z-20 text-center text-[#1D1D1F]">
            <span className="line-mask">
              <span ref={lineOneRef} className="line-inner prelude-line-enter">
                THE FUTURE
              </span>
            </span>
            <span className="line-mask">
              <span ref={lineTwoRef} className="line-inner prelude-line-enter">
                LOOKS DIFFERENT.
              </span>
            </span>
          </h1>

          <p
            ref={subRef}
            className="relative z-20 mt-3 text-center text-[17px] font-normal tracking-[-0.015em] text-[#424245] sm:text-[21px]"
          >
            Designed to move you.
          </p>

          <div className="relative mt-5 w-full max-w-[1160px]">
            <div
              ref={heroImageWrapRef}
              className="relative mx-auto overflow-hidden rounded-3xl"
            >
              <picture>
                <source
                  media="(max-width: 767px)"
                  srcSet="/assets/images/hero/iphone-family-mobile.webp"
                />
                <img
                  src="/assets/images/hero/iphone-family.webp"
                  alt="Apple iPhone ecosystem hardware family isolated on studio surface"
                  data-prewarm="true"
                  className="mx-auto h-[240px] w-full object-cover object-bottom md:h-[38vh] md:min-h-[260px] md:max-h-[400px]"
                />
              </picture>

              {/* Opaque masked transition reveal into unfolded iPhone Duo */}
              <div
                ref={maskRevealRef}
                style={
                  reducedMotion
                    ? { opacity: 0, pointerEvents: 'none' }
                    : { clipPath: 'inset(100% 0% 0% 0%)' }
                }
                className="pointer-events-none absolute inset-0 overflow-hidden bg-white"
              >
                <img
                  src="/assets/images/iphone/duo-open.webp"
                  alt="iPhone Duo unfolded display reveal"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div
              ref={heroShadowRef}
              aria-hidden="true"
              className="mx-auto mt-3 h-4 w-4/5 rounded-full bg-black/14 blur-xl"
            />
          </div>
        </div>

        <div
          ref={cueRef}
          className="relative z-20 flex items-center justify-between pt-2 text-[#86868B]"
        >
          <span className="tech-label">THINK DIFFERENTLY. EXPERIENCE EVERYTHING.</span>
          <div className="flex items-center gap-3">
            <span className="tech-label">SCROLL TO BEGIN</span>
            <span className="block h-[1px] w-10 bg-[#86868B]/60" />
          </div>
        </div>
      </div>

      <div
        ref={veilRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 bg-white opacity-0"
      />
    </section>
  );
}
