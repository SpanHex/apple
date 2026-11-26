'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AcousticCanvas } from '@/components/canvas/AcousticCanvas';
import { AppleHlsVideo } from '@/components/video/AppleHlsVideo';
import { type FilmReference } from '@/components/video/FilmModal';
import { HLS_STREAMS, OFFICIAL_FILMS } from '@/data/products';
import { SCROLL_DISTANCES } from '@/animations/motionTokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ChapterAirPodsProps {
  onWatchFilm: (film: FilmReference) => void;
}

export function ChapterAirPods({ onWatchFilm }: ChapterAirPodsProps) {
  const proPinRef = useRef<HTMLDivElement | null>(null);
  const darkAtmosphereRef = useRef<HTMLDivElement | null>(null);
  const proHeadRef = useRef<HTMLDivElement | null>(null);
  const heroPodsRef = useRef<HTMLDivElement | null>(null);
  const caseLayerRef = useRef<HTMLDivElement | null>(null);
  const acousticMacroRef = useRef<HTMLDivElement | null>(null);
  const lifestyleAncRef = useRef<HTMLDivElement | null>(null);

  const maxGalleryRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  const airpodsFilm = OFFICIAL_FILMS.find((f) => f.id === 'film-airpods-pro-3')!;

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: proPinRef.current,
            start: 'top top',
            end: SCROLL_DISTANCES.airpods,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (self.isActive) {
                window.dispatchEvent(
                  new CustomEvent('apple-surface-theme', { detail: { dark: self.progress > 0.45 } })
                );
              }
            },
          },
        });

        tl
          .fromTo(
            heroPodsRef.current,
            { scale: 0.9 },
            { scale: 1.08, duration: 0.55, ease: 'none' },
            0
          )
          .fromTo(
            caseLayerRef.current,
            { opacity: 0, scale: 1.06, yPercent: 12 },
            { opacity: 1, scale: 1, yPercent: 0, duration: 0.6, ease: 'power3.out' },
            0.45
          )
          .to(darkAtmosphereRef.current, { opacity: 1, duration: 0.6, ease: 'none' }, 0.85)
          .to(proHeadRef.current, { color: '#F5F5F7', duration: 0.5, ease: 'none' }, 0.85)
          .fromTo(
            acousticMacroRef.current,
            { clipPath: 'inset(0% 50% 0% 50%)', opacity: 0 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
              duration: 0.7,
              ease: 'power3.inOut',
            },
            0.95
          )
          .fromTo(
            lifestyleAncRef.current,
            { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.03 },
            { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.75, ease: 'power3.out' },
            1.5
          );

        gsap.fromTo(
          '.max-parallax-card',
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.14,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: maxGalleryRef.current,
              start: 'top 78%',
            },
          }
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
    <section id="airpods" data-chapter="5" className="relative w-full">
      {/* ACT 5A — AirPods Pro 3 & AirPods 5 */}
      <div
        ref={proPinRef}
        data-theme="light"
        className="scene-pin relative flex min-h-screen flex-col justify-between bg-white px-[var(--gutter)] pt-[calc(var(--nav-height)+24px)] pb-18 text-[#1D1D1F]"
      >
        {/* Atmospheric transition into rich charcoal acoustic space */}
        <div
          ref={darkAtmosphereRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#111113] opacity-0"
        />

        <AcousticCanvas />

        <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between gap-6">
          <div ref={proHeadRef} className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="tech-label block opacity-65">CHAPTER 05 · AIRPODS PRO 3 & AIRPODS 5</span>
              <h2 className="display-chapter mt-2">
                <span className="line-mask">
                  <span className="line-inner">HEAR EVERYTHING</span>
                </span>
                <span className="line-mask">
                  <span className="line-inner">DIFFERENTLY.</span>
                </span>
              </h2>
            </div>

            <div className="max-w-md">
              <p className="text-[15px] leading-relaxed opacity-80 sm:text-[17px]">
                Sound, reimagined through custom acoustic geometry, Active Noise Cancellation, and
                spatial stillness.
              </p>
              <button
                type="button"
                onClick={() => onWatchFilm(airpodsFilm)}
                className="tech-label mt-3 inline-flex items-center gap-2 rounded-full border border-current/25 px-4 py-1.5 transition hover:border-current"
              >
                <span>WATCH AIRPODS PRO 3 FILM</span>
                <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>

          <div className="relative flex-1 min-h-[440px] sm:min-h-[520px] overflow-hidden rounded-3xl shadow-2xl">
            <div ref={heroPodsRef} className="absolute inset-0 bg-white">
              <img
                src="/assets/images/airpods/pro3-hero.webp"
                alt="AirPods Pro 3 earbuds floating on white studio surface"
                data-prewarm="true"
                className="h-full w-full object-cover"
              />
            </div>

            <div
              ref={caseLayerRef}
              className={`${
                reducedMotion ? 'hidden' : 'absolute inset-0 opacity-0'
              } bg-white`}
            >
              <img
                src="/assets/images/airpods/pro3-case.webp"
                alt="AirPods Pro 3 open charging case"
                className="h-full w-full object-cover"
              />
            </div>

            <div
              ref={acousticMacroRef}
              style={
                reducedMotion
                  ? { opacity: 0, pointerEvents: 'none' }
                  : { clipPath: 'inset(0% 50% 0% 50%)', opacity: 0 }
              }
              className="absolute inset-0 bg-[#111113]"
            >
              <img
                src="/assets/images/airpods/pro3-acoustic.webp"
                alt="AirPods Pro 3 acoustic architecture macro view"
                className="h-full w-full object-cover"
              />
            </div>

            <div
              ref={lifestyleAncRef}
              style={reducedMotion ? undefined : { clipPath: 'inset(100% 0% 0% 0%)' }}
              className={`${
                reducedMotion ? 'relative mt-6' : 'absolute inset-0'
              } grid grid-cols-1 gap-4 bg-[#111113] p-4 md:grid-cols-12`}
            >
              <div className="relative overflow-hidden rounded-2xl md:col-span-7">
                <img
                  src="/assets/images/airpods/pro3-anc.webp"
                  alt="Active Noise Cancellation immersive lifestyle scene"
                  className="h-full w-full object-cover"
                />
                <span className="tech-label absolute bottom-4 left-4 rounded-full bg-black/60 px-3 py-1 text-white/85 backdrop-blur-md">
                  ACTIVE NOISE CANCELLATION · QUIET THE WORLD
                </span>
              </div>
              <div className="flex flex-col justify-between gap-4 md:col-span-5">
                <AppleHlsVideo
                  hlsUrl={HLS_STREAMS.airpodsPro3}
                  posterSrc="/assets/images/airpods/pro3-hero.webp"
                  posterAlt="AirPods Pro 3 official product film"
                  label="AIRPODS PRO 3 · ACOUSTIC FILM"
                  className="rounded-2xl border border-white/10"
                />
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-black">
                  <img
                    src="/assets/images/airpods/airpods5-hero.webp"
                    alt="AirPods 5 with Active Noise Cancellation"
                    className="aspect-[16/9] w-full object-cover"
                  />
                  <p className="compact-spec px-4 py-2.5 text-white/80">
                    AirPods 5 — Active Noise Cancellation and redesigned acoustics for everyone.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ACT 5B — AirPods Max 2 Editorial Industrial Study */}
      <div
        ref={maxGalleryRef}
        data-theme="light"
        className="bg-[#F5F5F7] px-[var(--gutter)] py-20 text-[#1D1D1F] sm:py-28"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="tech-label text-[#86868B]">CHAPTER 05B · AIRPODS MAX 2</span>
              <h3 className="display-sub mt-2 text-[#1D1D1F]">
                Machined aluminium. Knit mesh canopy.
              </h3>
            </div>
            <a
              href="https://www.apple.com/in/airpods-max/"
              target="_blank"
              rel="noreferrer"
              className="tech-label text-[#424245] transition hover:text-black"
            >
              APPLE.COM/IN/AIRPODS-MAX ↗
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <figure className="max-parallax-card overflow-hidden rounded-3xl bg-white shadow-sm md:col-span-7">
              <img
                src="/assets/images/airpods/max2-design.webp"
                alt="AirPods Max 2 industrial design showing headband canopy and anodised earcups"
                className="aspect-[16/9] w-full object-cover"
              />
              <figcaption className="flex items-center justify-between px-6 py-4">
                <span className="font-display text-base font-medium">Anodised Aluminium Cups</span>
                <span className="tech-label text-[#86868B]">DIGITAL CROWN · BREATHABLE MESH</span>
              </figcaption>
            </figure>

            <figure className="max-parallax-card overflow-hidden rounded-3xl bg-white shadow-sm md:col-span-5">
              <img
                src="/assets/images/airpods/max2-blue.webp"
                alt="AirPods Max 2 over-ear acoustic cushions in Blue"
                className="aspect-[16/9] w-full object-cover md:aspect-[4/3]"
              />
              <figcaption className="px-6 py-4">
                <span className="font-display text-base font-medium">Memory Foam Acoustics</span>
                <p className="mt-1 text-sm text-[#424245]">
                  Up to 1.5x more Active Noise Cancellation in five saturated finishes.
                </p>
              </figcaption>
            </figure>

            <figure className="max-parallax-card overflow-hidden rounded-3xl bg-white shadow-sm md:col-span-12">
              <img
                src="/assets/images/airpods/max2-colors.webp"
                alt="AirPods Max 2 five colour finishes lineup"
                className="aspect-[21/9] w-full object-cover"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
