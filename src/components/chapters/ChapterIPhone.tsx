'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AmbientLightCanvas } from '@/components/canvas/AmbientLightCanvas';
import { AppleHlsVideo } from '@/components/video/AppleHlsVideo';
import { type FilmReference } from '@/components/video/FilmModal';
import { HLS_STREAMS, OFFICIAL_FILMS } from '@/data/products';
import { SCROLL_DISTANCES } from '@/animations/motionTokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ChapterIPhoneProps {
  onWatchFilm: (film: FilmReference) => void;
}

const PRO_FINISHES = [
  {
    id: 'burgundy',
    label: 'Burgundy',
    swatch: '#5A1B2A',
    src: '/assets/images/iphone/18pro-finish-burgundy.webp',
    alt: 'iPhone 18 Pro in Burgundy finish',
  },
  {
    id: 'glacier',
    label: 'Glacier',
    swatch: '#CBD7E2',
    src: '/assets/images/iphone/18pro-finish-glacier.webp',
    alt: 'iPhone 18 Pro in Glacier finish',
  },
  {
    id: 'silver',
    label: 'Silver',
    swatch: '#E3E4E6',
    src: '/assets/images/iphone/18pro-finish-silver.webp',
    alt: 'iPhone 18 Pro in Silver finish',
  },
  {
    id: 'black',
    label: 'Black',
    swatch: '#1F2024',
    src: '/assets/images/iphone/18pro-finish-black.webp',
    alt: 'iPhone 18 Pro in Black finish',
  },
] as const;

export function ChapterIPhone({ onWatchFilm }: ChapterIPhoneProps) {
  const duoPinRef = useRef<HTMLDivElement | null>(null);
  const duoBackdropRef = useRef<HTMLDivElement | null>(null);
  const duoClosedRef = useRef<HTMLDivElement | null>(null);
  const duoOpenMaskRef = useRef<HTMLDivElement | null>(null);
  const duoLayersRef = useRef<HTMLDivElement | null>(null);
  const duoColorsRef = useRef<HTMLDivElement | null>(null);
  const duoHeadlineRef = useRef<HTMLDivElement | null>(null);

  const proPinRef = useRef<HTMLDivElement | null>(null);
  const proHeroStartRef = useRef<HTMLDivElement | null>(null);
  const proHeroEndRef = useRef<HTMLDivElement | null>(null);
  const proCamMacroRef = useRef<HTMLDivElement | null>(null);
  const proCopyRef = useRef<HTMLDivElement | null>(null);
  const proFinishesRef = useRef<HTMLDivElement | null>(null);

  const [selectedFinish, setSelectedFinish] = useState<(typeof PRO_FINISHES)[number]['id']>('burgundy');
  const reducedMotion = useReducedMotion();

  const duoFilm = OFFICIAL_FILMS.find((f) => f.id === 'film-iphone-duo')!;
  const proFilm = OFFICIAL_FILMS.find((f) => f.id === 'film-iphone-18-pro')!;

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        // ACT 1A: iPhone Duo — Closed -> Open -> Interface & Optics -> Night-sky Colors
        const duoTl = gsap.timeline({
          scrollTrigger: {
            trigger: duoPinRef.current,
            start: 'top top',
            end: SCROLL_DISTANCES.iphoneDuo,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (self.isActive) {
                window.dispatchEvent(
                  new CustomEvent('apple-surface-theme', { detail: { dark: self.progress > 0.48 } })
                );
              }
            },
          },
        });

        duoTl
          .fromTo(
            duoClosedRef.current,
            { scale: 0.88, yPercent: 4 },
            { scale: 1.06, yPercent: 0, duration: 0.65, ease: 'none' },
            0
          )
          .fromTo(
            duoOpenMaskRef.current,
            { clipPath: 'inset(0% 100% 0% 0%)', scale: 1.08 },
            { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.8, ease: 'power3.inOut' },
            0.55
          )
          .to(
            duoBackdropRef.current,
            { opacity: 1, duration: 0.6, ease: 'none' },
            0.7
          )
          .to(
            duoHeadlineRef.current,
            { color: '#F5F5F7', yPercent: -10, duration: 0.5, ease: 'none' },
            0.75
          )
          .fromTo(
            duoLayersRef.current,
            { opacity: 0, yPercent: 18 },
            { opacity: 1, yPercent: 0, duration: 0.65, ease: 'power3.out' },
            1.2
          )
          .to(
            duoLayersRef.current,
            { opacity: 0, yPercent: -10, duration: 0.45, ease: 'none' },
            1.9
          )
          .fromTo(
            duoColorsRef.current,
            { clipPath: 'inset(100% 0% 0% 0%)', scale: 0.98 },
            { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.65, ease: 'power3.out' },
            2.05
          );

        // ACT 1B: iPhone 18 Pro — Exact 0–100% beat sheet
        const proTl = gsap.timeline({
          scrollTrigger: {
            trigger: proPinRef.current,
            start: 'top top',
            end: SCROLL_DISTANCES.iphonePro,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
        });

        proTl
          // 0-15%: dark studio intro
          .fromTo(
            proHeroStartRef.current,
            { scale: 0.88, opacity: 0.7 },
            { scale: 1, opacity: 1, duration: 0.35, ease: 'none' },
            0
          )
          // 15-30%: gradual scale growth
          .to(
            proHeroStartRef.current,
            { scale: 1.18, duration: 0.35, ease: 'none' },
            0.35
          )
          // 30-45%: camera moves into the camera system
          .fromTo(
            proCamMacroRef.current,
            { clipPath: 'inset(50% 25% 50% 25%)', scale: 1.24, opacity: 0 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1.04,
              opacity: 1,
              duration: 0.45,
              ease: 'power3.inOut',
            },
            0.65
          )
          // 45-60%: close-up lens hold + settle
          .to(
            proCamMacroRef.current,
            { scale: 1, duration: 0.35, ease: 'none' },
            1.1
          )
          // 60-75%: large text appears beside the product
          .fromTo(
            proCopyRef.current,
            { opacity: 0, xPercent: 10 },
            { opacity: 1, xPercent: 0, duration: 0.45, ease: 'power3.out' },
            1.35
          )
          // 75-90%: finish gallery + film frame transition
          .to(
            proCamMacroRef.current,
            { opacity: 0, scale: 0.96, duration: 0.35, ease: 'none' },
            1.8
          )
          .fromTo(
            proFinishesRef.current,
            { opacity: 0, yPercent: 10 },
            { opacity: 1, yPercent: 0, duration: 0.45, ease: 'power3.out' },
            1.9
          )
          // 90-100%: complete hero composition return
          .fromTo(
            proHeroEndRef.current,
            { opacity: 0, scale: 0.96 },
            { opacity: 1, scale: 1, duration: 0.45, ease: 'power3.out' },
            2.35
          );
      });

      return () => mm.revert();
    });

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [reducedMotion]);

  const activeFinishObj = PRO_FINISHES.find((f) => f.id === selectedFinish) ?? PRO_FINISHES[0];

  return (
    <section id="iphone" data-chapter="1" className="relative w-full">
      {/* ACT 1A — iPhone Duo */}
      <div
        ref={duoPinRef}
        data-theme="light"
        className="scene-pin relative flex min-h-screen flex-col justify-between bg-white px-[var(--gutter)] pt-[calc(var(--nav-height)+24px)] pb-18 text-[#1D1D1F]"
      >
        {/* Night-sky transition layer */}
        <div
          ref={duoBackdropRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0D14] via-[#0E131D] to-[#000000] opacity-0"
        />

        <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between">
          <div ref={duoHeadlineRef} className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="tech-label block opacity-65">CHAPTER 01 · IPHONE DUO</span>
              <h2 className="display-chapter mt-2">
                <span className="line-mask">
                  <span className="line-inner">A NEW PERSPECTIVE.</span>
                </span>
              </h2>
            </div>
            <div className="max-w-md">
              <p className="text-[15px] leading-relaxed opacity-80 sm:text-[17px]">
                The largest iPhone display ever, engineered into a thin foldable design with the
                A20 Pro chip and a 48MP Dual Fusion camera system.
              </p>
              <button
                type="button"
                onClick={() => onWatchFilm(duoFilm)}
                className="tech-label mt-3 inline-flex items-center gap-2 rounded-full border border-current/25 px-4 py-1.5 transition hover:border-current"
              >
                <span>WATCH IPHONE DUO FILM</span>
                <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>

          {/* Staged Composition Frame */}
          <div className="relative my-6 flex-1 min-h-[420px] sm:min-h-[520px]">
            {/* Closed iPhone Duo */}
            <div
              ref={duoClosedRef}
              className="absolute inset-0 overflow-hidden rounded-3xl bg-[#F5F5F7] shadow-xl"
            >
              <img
                src="/assets/images/iphone/duo-closed.webp"
                alt="iPhone Duo closed profile"
                data-prewarm="true"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Opened iPhone Duo Reveal */}
            <div
              ref={duoOpenMaskRef}
              style={reducedMotion ? undefined : { clipPath: 'inset(0% 100% 0% 0%)' }}
              className="absolute inset-0 overflow-hidden rounded-3xl bg-[#0A0D14] shadow-2xl"
            >
              <img
                src="/assets/images/iphone/duo-open.webp"
                alt="iPhone Duo unfolded display"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Layered Display, iOS & Dual Fusion Camera Triptych */}
            <div
              ref={duoLayersRef}
              className={`${
                reducedMotion ? 'relative mt-6 opacity-100' : 'absolute inset-4 opacity-0'
              } grid grid-cols-1 gap-4 md:grid-cols-3 md:items-center`}
            >
              <figure className="overflow-hidden rounded-2xl border border-white/15 bg-black/70 backdrop-blur-md">
                <img
                  src="/assets/images/iphone/duo-display.webp"
                  alt="iPhone Duo expansive inner display"
                  className="aspect-[16/10] w-full object-cover"
                />
                <figcaption className="compact-spec px-4 py-3 text-white/85">
                  Expansive canvas built for fluid multi-window workflows.
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-2xl border border-white/15 bg-black/70 backdrop-blur-md">
                <img
                  src="/assets/images/iphone/duo-ios.webp"
                  alt="iOS experience on iPhone Duo"
                  className="aspect-[16/10] w-full object-cover"
                />
                <figcaption className="compact-spec px-4 py-3 text-white/85">
                  Adaptive iOS interface spanning wide and folded postures.
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-2xl border border-white/15 bg-black/70 backdrop-blur-md">
                <img
                  src="/assets/images/iphone/duo-camera.webp"
                  alt="iPhone Duo 48MP Dual Fusion camera detail"
                  className="aspect-[16/10] w-full object-cover"
                />
                <figcaption className="compact-spec px-4 py-3 text-white/85">
                  48MP Dual Fusion optics sculpted flush into the rear enclosure.
                </figcaption>
              </figure>
            </div>

            {/* Final iPhone Duo Lineup + Ambient HLS Film */}
            <div
              ref={duoColorsRef}
              style={reducedMotion ? undefined : { clipPath: 'inset(100% 0% 0% 0%)' }}
              className={`${
                reducedMotion ? 'relative mt-6' : 'absolute inset-0'
              } grid grid-cols-1 gap-4 overflow-hidden rounded-3xl bg-[#0A0D14] p-4 md:grid-cols-12`}
            >
              <div className="overflow-hidden rounded-2xl md:col-span-7">
                <img
                  src="/assets/images/iphone/duo-colors.webp"
                  alt="iPhone Duo official colour finishes front and rear composition"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between gap-4 md:col-span-5">
                <AppleHlsVideo
                  hlsUrl={HLS_STREAMS.iphoneDuo}
                  posterSrc="/assets/images/iphone/duo-open.webp"
                  posterAlt="iPhone Duo official product film"
                  label="IPHONE DUO · PRODUCT FILM"
                  className="rounded-2xl"
                />
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-[#F5F5F7]">
                  <p className="tech-label text-[#86868B]">A20 PRO · ALL-DAY BATTERY</p>
                  <p className="mt-2 text-sm text-white/85">
                    Folded for single-handed reach. Unfolded for cinema, photography, and
                    side-by-side creation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ACT 1B — iPhone 18 Pro */}
      <div
        ref={proPinRef}
        data-theme="dark"
        className="scene-pin relative flex min-h-screen flex-col justify-between bg-black px-[var(--gutter)] pt-[calc(var(--nav-height)+24px)] pb-18 text-[#F5F5F7]"
      >
        <AmbientLightCanvas mode="obsidian" />

        <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between gap-8">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="tech-label text-[#A1A1A6]">CHAPTER 01B · IPHONE 18 PRO</span>
              <h2 className="display-chapter mt-2 text-white">
                <span className="line-mask">
                  <span className="line-inner">PROFESSIONAL</span>
                </span>
                <span className="line-mask">
                  <span className="line-inner">BY DESIGN.</span>
                </span>
              </h2>
            </div>

            <div ref={proCopyRef} className="lg:col-span-5">
              <p className="text-[16px] leading-relaxed text-[#D2D2D7] sm:text-[18px]">
                48MP Main camera with variable aperture. Next-generation vapour chamber cooling.
                Powered by the A20 Pro chip.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onWatchFilm(proFilm)}
                  className="tech-label inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-1.5 text-white transition hover:border-white hover:bg-white hover:text-black"
                >
                  <span>WATCH PRO FILM</span>
                  <span aria-hidden="true">↗</span>
                </button>
                <a
                  href="https://www.apple.com/in/iphone-18-pro/"
                  target="_blank"
                  rel="noreferrer"
                  className="tech-label text-[#86868B] transition hover:text-white"
                >
                  APPLE.COM/IN/IPHONE-18-PRO ↗
                </a>
              </div>
            </div>
          </div>

          {/* Core Animated Stage */}
          <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="relative min-h-[380px] overflow-hidden rounded-3xl border border-white/10 bg-[#070709] sm:min-h-[480px] lg:col-span-8">
              <div ref={proHeroStartRef} className="absolute inset-0">
                <img
                  src="/assets/images/iphone/18pro-hero-start.webp"
                  alt="iPhone 18 Pro silhouette in obsidian studio"
                  className="h-full w-full object-cover"
                />
              </div>

              <div
                ref={proCamMacroRef}
                style={
                  reducedMotion
                    ? { opacity: 0, pointerEvents: 'none' }
                    : { clipPath: 'inset(50% 25% 50% 25%)', opacity: 0 }
                }
                className="absolute inset-0 overflow-hidden bg-black"
              >
                <img
                  src="/assets/images/iphone/18pro-camera-macro.webp"
                  alt="iPhone 18 Pro 48MP variable aperture camera macro"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute bottom-5 left-5 rounded-full bg-black/70 px-4 py-1.5 backdrop-blur-md">
                  <span className="tech-label text-white/90">
                    48MP MAIN · VARIABLE APERTURE OPTICS
                  </span>
                </div>
              </div>

              <div
                ref={proHeroEndRef}
                className={reducedMotion ? 'hidden' : 'pointer-events-none absolute inset-0 opacity-0'}
              >
                <img
                  src="/assets/images/iphone/18pro-hero-end.webp"
                  alt="iPhone 18 Pro final composition"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Interactive Finish Study + Ambient HLS Film */}
            <div ref={proFinishesRef} className="flex flex-col gap-5 lg:col-span-4">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#101014]">
                <img
                  src={activeFinishObj.src}
                  alt={activeFinishObj.alt}
                  className="aspect-[16/10] w-full object-cover transition-opacity duration-300"
                />
                <div className="flex items-center justify-between border-t border-white/10 px-4 py-3">
                  <span className="tech-label text-[#86868B]">FINISH · {activeFinishObj.label}</span>
                  <div className="flex items-center gap-2" role="radiogroup" aria-label="iPhone 18 Pro finishes">
                    {PRO_FINISHES.map((finish) => {
                      const active = finish.id === selectedFinish;
                      return (
                        <button
                          key={finish.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          aria-label={finish.label}
                          title={finish.label}
                          onClick={() => setSelectedFinish(finish.id)}
                          style={{ backgroundColor: finish.swatch }}
                          className={`h-5 w-5 rounded-full border transition ${
                            active ? 'scale-110 border-white ring-2 ring-white/40' : 'border-white/30 opacity-75 hover:opacity-100'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>

              <AppleHlsVideo
                hlsUrl={HLS_STREAMS.iphone18Pro}
                posterSrc="/assets/images/iphone/18pro-hero-end.webp"
                posterAlt="iPhone 18 Pro product film"
                label="IPHONE 18 PRO · STUDIO STREAM"
                className="rounded-2xl border border-white/10"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
