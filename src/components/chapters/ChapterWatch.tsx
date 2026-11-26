'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type FilmReference } from '@/components/video/FilmModal';
import { OFFICIAL_FILMS } from '@/data/products';
import { SCROLL_DISTANCES } from '@/animations/motionTokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ChapterWatchProps {
  onWatchFilm: (film: FilmReference) => void;
}

export function ChapterWatch({ onWatchFilm }: ChapterWatchProps) {
  const s12PinRef = useRef<HTMLDivElement | null>(null);
  const s12RingOuterRef = useRef<HTMLDivElement | null>(null);
  const s12RingInnerRef = useRef<HTMLDivElement | null>(null);
  const s12HeroRef = useRef<HTMLDivElement | null>(null);
  const s12EndMaskRef = useRef<HTMLDivElement | null>(null);
  const s12CardsRef = useRef<HTMLDivElement | null>(null);

  const u4PinRef = useRef<HTMLDivElement | null>(null);
  const u4HeroRef = useRef<HTMLDivElement | null>(null);
  const u4FinishesRef = useRef<HTMLDivElement | null>(null);
  const u4OutdoorRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  const watchFilm = OFFICIAL_FILMS.find((f) => f.id === 'film-watch-s12')!;

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        // ACT 4A — Series 12 Circular Editorial Studio
        const s12Tl = gsap.timeline({
          scrollTrigger: {
            trigger: s12PinRef.current,
            start: 'top top',
            end: SCROLL_DISTANCES.watchSeries,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
        });

        s12Tl
          .to(s12RingOuterRef.current, { rotate: 45, scale: 1.08, duration: 1.4, ease: 'none' }, 0)
          .to(s12RingInnerRef.current, { rotate: -60, scale: 0.96, duration: 1.4, ease: 'none' }, 0)
          .fromTo(
            s12HeroRef.current,
            { scale: 0.9 },
            { scale: 1.08, duration: 0.7, ease: 'none' },
            0
          )
          .fromTo(
            s12EndMaskRef.current,
            { clipPath: 'circle(0% at 50% 50%)' },
            { clipPath: 'circle(78% at 50% 50%)', duration: 0.8, ease: 'power3.inOut' },
            0.45
          )
          .fromTo(
            s12CardsRef.current,
            { opacity: 0, yPercent: 12 },
            { opacity: 1, yPercent: 0, duration: 0.55, ease: 'power3.out' },
            1.0
          );

        // ACT 4B — Apple Watch Ultra 4 Titanium Contrast
        const u4Tl = gsap.timeline({
          scrollTrigger: {
            trigger: u4PinRef.current,
            start: 'top top',
            end: SCROLL_DISTANCES.watchUltra,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
        });

        u4Tl
          .fromTo(
            u4HeroRef.current,
            { xPercent: 20, scale: 0.9 },
            { xPercent: 0, scale: 1.08, duration: 0.75, ease: 'power3.out' },
            0
          )
          .fromTo(
            u4FinishesRef.current,
            { opacity: 0, yPercent: 14 },
            { opacity: 1, yPercent: 0, duration: 0.65, ease: 'power3.out' },
            0.55
          )
          .to(
            u4FinishesRef.current,
            { opacity: 0, yPercent: -10, duration: 0.4, ease: 'none' },
            1.35
          )
          .fromTo(
            u4OutdoorRef.current,
            { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.08 },
            { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.75, ease: 'power3.inOut' },
            1.5
          );
      });

      return () => mm.revert();
    });

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [reducedMotion]);

  return (
    <section id="watch" data-chapter="4" className="relative w-full">
      {/* ACT 4A — Series 12 */}
      <div
        ref={s12PinRef}
        data-theme="light"
        className="scene-pin relative flex min-h-screen flex-col justify-between bg-white px-[var(--gutter)] pt-[calc(var(--nav-height)+20px)] pb-18 text-[#1D1D1F]"
      >
        <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between gap-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="tech-label text-[#86868B]">CHAPTER 04 · APPLE WATCH SERIES 12</span>
              <h2 className="display-chapter mt-2 text-[#1D1D1F]">
                <span className="line-mask">
                  <span className="line-inner">TIME, REIMAGINED.</span>
                </span>
              </h2>
            </div>
            <div className="max-w-md">
              <p className="text-[15px] leading-relaxed text-[#424245] sm:text-[17px]">
                Every moment matters. An edge-to-edge display unified with advanced health sensing,
                readiness cues, and wearable intelligence.
              </p>
              <button
                type="button"
                onClick={() => onWatchFilm(watchFilm)}
                className="tech-label mt-3 inline-flex items-center gap-2 rounded-full border border-black/20 px-4 py-1.5 text-[#1D1D1F] transition hover:border-black"
              >
                <span>WATCH SERIES 12 FILM</span>
                <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>

          {/* Circular Editorial Composition — CSS hairline rings only, zero SVG watch */}
          <div className="relative flex flex-1 items-center justify-center py-4">
            <div
              ref={s12RingOuterRef}
              aria-hidden="true"
              className="pointer-events-none absolute h-[min(64vw,520px)] w-[min(64vw,520px)] rounded-full border border-dashed border-[#86868B]/30"
            />
            <div
              ref={s12RingInnerRef}
              aria-hidden="true"
              className="pointer-events-none absolute h-[min(50vw,410px)] w-[min(50vw,410px)] rounded-full border border-[#1D1D1F]/12"
            />

            <div className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-[#F5F5F7] shadow-xl">
              <div ref={s12HeroRef}>
                <img
                  src="/assets/images/watch/s12-hero.webp"
                  alt="Apple Watch Series 12 editorial hero"
                  data-prewarm="true"
                  className="aspect-[16/9] max-h-[44vh] w-full object-cover"
                />
              </div>

              <div
                ref={s12EndMaskRef}
                style={
                  reducedMotion
                    ? { opacity: 0, pointerEvents: 'none' }
                    : { clipPath: 'circle(0% at 50% 50%)' }
                }
                className="absolute inset-0 overflow-hidden bg-[#F5F5F7]"
              >
                <img
                  src="/assets/images/watch/s12-end.webp"
                  alt="Apple Watch Series 12 display and case close-up"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div
            ref={s12CardsRef}
            className="grid grid-cols-1 gap-4 md:grid-cols-2"
          >
            <figure className="flex items-center gap-4 overflow-hidden rounded-2xl border border-[#E8E8ED] bg-[#FAFAFA] p-3">
              <img
                src="/assets/images/watch/s12-sensing.webp"
                alt="Apple Watch Series 12 health sensing architecture"
                className="h-24 w-36 shrink-0 rounded-xl object-cover"
              />
              <figcaption>
                <p className="tech-label text-[#86868B]">HEALTH SENSING</p>
                <p className="mt-1 text-sm text-[#424245]">
                  Continuous optical and thermal sensors engineered into a slim crystal back.
                </p>
              </figcaption>
            </figure>

            <figure className="flex items-center gap-4 overflow-hidden rounded-2xl border border-[#E8E8ED] bg-[#FAFAFA] p-3">
              <img
                src="/assets/images/watch/s12-readiness.webp"
                alt="Apple Watch Series 12 readiness interface"
                className="h-24 w-36 shrink-0 rounded-xl object-cover"
              />
              <figcaption>
                <p className="tech-label text-[#86868B]">INSIGHTS & READINESS</p>
                <p className="mt-1 text-sm text-[#424245]">
                  Clear daily readiness and recovery context designed in SF Compact typography.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* ACT 4B — Apple Watch Ultra 4 */}
      <div
        ref={u4PinRef}
        data-theme="dark"
        className="scene-pin relative flex min-h-screen flex-col justify-between bg-[#0B0C0E] px-[var(--gutter)] pt-[calc(var(--nav-height)+28px)] pb-12 text-[#F5F5F7]"
      >
        <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between gap-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="tech-label text-[#86868B]">CHAPTER 04B · APPLE WATCH ULTRA 4</span>
              <h2 className="display-chapter mt-2 text-white">
                <span className="line-mask">
                  <span className="line-inner">FORGED FOR EXTREMES.</span>
                </span>
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-[#A1A1A6] sm:text-[17px]">
              Aerospace-grade Natural and Black titanium cases built for alpine altitude, ocean
              depths, and extended endurance running.
            </p>
          </div>

          <div className="relative flex-1 min-h-[440px] sm:min-h-[520px] overflow-hidden rounded-3xl border border-white/10 bg-black">
            <div ref={u4HeroRef} className="absolute inset-0">
              <img
                src="/assets/images/watch/ultra4-hero.webp"
                alt="Apple Watch Ultra 4 titanium profile"
                className="h-full w-full object-cover"
              />
            </div>

            <div
              ref={u4FinishesRef}
              className={`${
                reducedMotion ? 'relative mt-6 opacity-100' : 'absolute inset-4 opacity-0'
              } grid grid-cols-1 gap-4 md:grid-cols-3 md:items-end`}
            >
              <figure className="overflow-hidden rounded-2xl border border-white/15 bg-black/80 backdrop-blur-md">
                <img
                  src="/assets/images/watch/ultra4-natural.webp"
                  alt="Apple Watch Ultra 4 Natural Titanium finish"
                  className="aspect-[16/10] w-full object-cover"
                />
                <figcaption className="tech-label px-4 py-3 text-white/85">
                  NATURAL TITANIUM
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-2xl border border-white/15 bg-black/80 backdrop-blur-md">
                <img
                  src="/assets/images/watch/ultra4-black.webp"
                  alt="Apple Watch Ultra 4 Black Titanium finish"
                  className="aspect-[16/10] w-full object-cover"
                />
                <figcaption className="tech-label px-4 py-3 text-white/85">
                  BLACK TITANIUM
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-2xl border border-white/15 bg-black/80 backdrop-blur-md">
                <img
                  src="/assets/images/watch/ultra4-resistance.webp"
                  alt="Apple Watch Ultra 4 rugged hardware resistance detail"
                  className="aspect-[16/10] w-full object-cover"
                />
                <figcaption className="tech-label px-4 py-3 text-white/85">
                  SAPPHIRE & TITANIUM GUARD
                </figcaption>
              </figure>
            </div>

            <div
              ref={u4OutdoorRef}
              style={
                reducedMotion
                  ? { opacity: 0, pointerEvents: 'none' }
                  : { clipPath: 'inset(100% 0% 0% 0%)' }
              }
              className="absolute inset-0 overflow-hidden bg-black"
            >
              <img
                src="/assets/images/watch/ultra4-running.webp"
                alt="Apple Watch Ultra 4 in outdoor endurance running environment"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-6 sm:p-8">
                <p className="tech-label text-white/75">APPLE WATCH ULTRA 4 · ENDURANCE</p>
                <p className="display-sub mt-1 text-white">Heartcore innovation.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
