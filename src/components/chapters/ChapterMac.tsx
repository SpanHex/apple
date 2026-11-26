'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AppleHlsVideo } from '@/components/video/AppleHlsVideo';
import { type FilmReference } from '@/components/video/FilmModal';
import { HLS_STREAMS, OFFICIAL_FILMS } from '@/data/products';
import { SCROLL_DISTANCES } from '@/animations/motionTokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ChapterMacProps {
  onWatchFilm: (film: FilmReference) => void;
}

const IMAC_SWATCHES = [
  { name: 'Blue', tint: '#EDF3FA', src: '/assets/images/mac/imac-blue.webp' },
  { name: 'Pink', tint: '#FAF0F3', src: '/assets/images/mac/imac-pink.webp' },
  { name: 'Orange', tint: '#FCF2EC', src: '/assets/images/mac/imac-orange.webp' },
  { name: 'Green', tint: '#EEF6F1', src: '/assets/images/mac/imac-green.webp' },
] as const;

export function ChapterMac({ onWatchFilm }: ChapterMacProps) {
  // 2A: MacBook Neo
  const neoPinRef = useRef<HTMLDivElement | null>(null);
  const neoBgTintRef = useRef<HTMLDivElement | null>(null);
  const neoColorsRef = useRef<HTMLDivElement | null>(null);
  const neoHeroRef = useRef<HTMLDivElement | null>(null);
  const neoDisplayRef = useRef<HTMLDivElement | null>(null);

  // 2B: MacBook Air M5 horizontal camera rail
  const airPinRef = useRef<HTMLDivElement | null>(null);
  const airTrackRef = useRef<HTMLDivElement | null>(null);

  // 2C: MacBook Pro M6 / PROLED XDR
  const proPinRef = useRef<HTMLDivElement | null>(null);
  const proStartRef = useRef<HTMLDivElement | null>(null);
  const proHeroRef = useRef<HTMLDivElement | null>(null);
  const proProledRef = useRef<HTMLDivElement | null>(null);
  const proChipRef = useRef<HTMLDivElement | null>(null);

  // 2D: iMac chromatic transitions
  const imacPinRef = useRef<HTMLDivElement | null>(null);
  const imacBgRef = useRef<HTMLDivElement | null>(null);
  const imacLayersRef = useRef<Array<HTMLDivElement | null>>([]);

  const reducedMotion = useReducedMotion();
  const neoFilm = OFFICIAL_FILMS.find((f) => f.id === 'film-macbook-neo')!;
  const airFilm = OFFICIAL_FILMS.find((f) => f.id === 'film-macbook-air')!;
  const mbpFilm = OFFICIAL_FILMS.find((f) => f.id === 'film-macbook-pro-m6')!;

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        // ACT 2A: MacBook Neo pastel progression
        const neoTl = gsap.timeline({
          scrollTrigger: {
            trigger: neoPinRef.current,
            start: 'top top',
            end: SCROLL_DISTANCES.macNeo,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
        });

        neoTl
          .fromTo(
            neoColorsRef.current,
            { scale: 0.92, yPercent: 6 },
            { scale: 1.04, yPercent: 0, duration: 0.65, ease: 'none' },
            0
          )
          .to(neoBgTintRef.current, { backgroundColor: '#F6EBEF', duration: 0.5 }, 0.3)
          .fromTo(
            neoHeroRef.current,
            { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.06 },
            { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.7, ease: 'power3.inOut' },
            0.55
          )
          .to(neoBgTintRef.current, { backgroundColor: '#EEF1F8', duration: 0.5 }, 1.0)
          .fromTo(
            neoDisplayRef.current,
            { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.05 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              duration: 0.75,
              ease: 'power3.inOut',
            },
            1.25
          );

        // ACT 2B: MacBook Air M5 horizontal gallery rail
        const track = airTrackRef.current;
        if (track) {
          gsap.to(track, {
            x: () => -(track.scrollWidth - window.innerWidth),
            ease: 'none',
            scrollTrigger: {
              trigger: airPinRef.current,
              start: 'top top',
              end: () => '+=' + Math.max(window.innerHeight * 1.4, track.scrollWidth - window.innerWidth),
              scrub: 1,
              pin: true,
              invalidateOnRefresh: true,
              anticipatePin: 1,
            },
          });

          gsap.utils.toArray<HTMLElement>('.air-panel-img').forEach((img) => {
            gsap.fromTo(
              img,
              { scale: 1.06, xPercent: -4 },
              {
                scale: 1,
                xPercent: 4,
                ease: 'none',
                scrollTrigger: {
                  trigger: airPinRef.current,
                  start: 'top top',
                  end: () =>
                    '+=' + Math.max(window.innerHeight * 1.4, track.scrollWidth - window.innerWidth),
                  scrub: true,
                },
              }
            );
          });
        }

        // ACT 2C: MacBook Pro M6 & PROLED XDR dark studio
        const proTl = gsap.timeline({
          scrollTrigger: {
            trigger: proPinRef.current,
            start: 'top top',
            end: SCROLL_DISTANCES.macPro,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
        });

        proTl
          .fromTo(
            proStartRef.current,
            { scale: 0.9, opacity: 0.75 },
            { scale: 1.06, opacity: 1, duration: 0.55, ease: 'none' },
            0
          )
          .fromTo(
            proHeroRef.current,
            { clipPath: 'inset(100% 0% 0% 0%)', scale: 0.98 },
            { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.55, ease: 'power3.out' },
            0.45
          )
          .fromTo(
            proProledRef.current,
            { clipPath: 'inset(0% 0% 100% 0%)', scale: 1.06 },
            { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.7, ease: 'power3.inOut' },
            0.95
          )
          .fromTo(
            proChipRef.current,
            { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.02 },
            { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.6, ease: 'power3.out' },
            1.55
          );

        // ACT 2D: iMac chromatic transitions
        const imacTl = gsap.timeline({
          scrollTrigger: {
            trigger: imacPinRef.current,
            start: 'top top',
            end: SCROLL_DISTANCES.macImac,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
        });

        IMAC_SWATCHES.forEach((swatch, idx) => {
          const el = imacLayersRef.current[idx];
          if (!el) return;
          const startAt = idx * 0.48;
          imacTl
            .fromTo(
              el,
              { clipPath: 'inset(0% 100% 0% 0%)', scale: 1.05 },
              { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.48, ease: 'power3.inOut' },
              startAt
            )
            .to(
              imacBgRef.current,
              { backgroundColor: swatch.tint, duration: 0.4, ease: 'none' },
              startAt
            );
        });
      });

      return () => mm.revert();
    });

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [reducedMotion]);

  return (
    <section id="mac" data-chapter="2" className="relative w-full">
      {/* ACT 2A — MacBook Neo */}
      <div
        ref={neoPinRef}
        data-theme="light"
        className="scene-pin relative flex min-h-screen flex-col justify-between bg-[#FAFAFA] px-[var(--gutter)] pt-[calc(var(--nav-height)+24px)] pb-18 text-[#1D1D1F]"
      >
        <div
          ref={neoBgTintRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#FAFAFA]"
        />

        <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between gap-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="tech-label text-[#86868B]">CHAPTER 02 · MACBOOK NEO</span>
              <h2 className="display-chapter mt-2 text-[#1D1D1F]">
                <span className="line-mask">
                  <span className="line-inner">POWER, REFINED.</span>
                </span>
              </h2>
            </div>

            <div className="max-w-md">
              <p className="text-[15px] leading-relaxed text-[#424245] sm:text-[17px]">
                Silver, Blush, Citrus, and Indigo durable aluminium enclosures engineered around a
                crisp Liquid Retina display and Apple Intelligence.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onWatchFilm(neoFilm)}
                  className="tech-label inline-flex items-center gap-2 rounded-full border border-black/20 px-4 py-1.5 text-[#1D1D1F] transition hover:border-black"
                >
                  <span>WATCH MACBOOK NEO FILM</span>
                  <span aria-hidden="true">↗</span>
                </button>
                <a
                  href="https://www.apple.com/in/macbook-neo/"
                  target="_blank"
                  rel="noreferrer"
                  className="tech-label text-[#86868B] transition hover:text-black"
                >
                  APPLE.COM/IN/MACBOOK-NEO ↗
                </a>
              </div>
            </div>
          </div>

          <div className="relative flex-1 min-h-[420px] sm:min-h-[520px] overflow-hidden rounded-3xl bg-white shadow-xl">
            <div ref={neoColorsRef} className="absolute inset-0">
              <img
                src="/assets/images/mac/neo-colors.webp"
                alt="MacBook Neo in Silver, Blush, Citrus, and Indigo"
                data-prewarm="true"
                className="h-full w-full object-cover"
              />
            </div>

            <div
              ref={neoHeroRef}
              style={
                reducedMotion
                  ? { opacity: 0, pointerEvents: 'none' }
                  : { clipPath: 'inset(100% 0% 0% 0%)' }
              }
              className="absolute inset-0 bg-white"
            >
              <img
                src="/assets/images/mac/neo-hero.webp"
                alt="MacBook Neo studio composition"
                className="h-full w-full object-cover"
              />
            </div>

            <div
              ref={neoDisplayRef}
              style={reducedMotion ? undefined : { clipPath: 'inset(100% 0% 0% 0%)' }}
              className={`${
                reducedMotion ? 'relative mt-6' : 'absolute inset-0'
              } grid grid-cols-1 gap-4 bg-[#F5F5F7] p-4 md:grid-cols-12`}
            >
              <div className="overflow-hidden rounded-2xl bg-white md:col-span-7">
                <img
                  src="/assets/images/mac/neo-display.webp"
                  alt="MacBook Neo Liquid Retina display detail"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between gap-4 md:col-span-5">
                <AppleHlsVideo
                  hlsUrl={HLS_STREAMS.macbookNeo}
                  posterSrc="/assets/images/mac/neo-static.webp"
                  posterAlt="MacBook Neo product film"
                  label="MACBOOK NEO · PRODUCT FILM"
                  className="rounded-2xl"
                />
                <div className="rounded-2xl bg-white p-5">
                  <p className="tech-label text-[#86868B]">FOUR OFFICIAL FINISHES</p>
                  <div className="mt-3 flex items-center gap-3">
                    {[
                      { name: 'Silver', hex: '#E3E4E6' },
                      { name: 'Blush', hex: '#F2CED6' },
                      { name: 'Citrus', hex: '#EAE0A6' },
                      { name: 'Indigo', hex: '#5D6C8C' },
                    ].map((c) => (
                      <div key={c.name} className="flex items-center gap-1.5">
                        <span
                          style={{ backgroundColor: c.hex }}
                          className="inline-block h-3.5 w-3.5 rounded-full border border-black/15"
                        />
                        <span className="compact-spec text-[#424245]">{c.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ACT 2B — MacBook Air M5 Horizontal Studio Sequence */}
      <div
        ref={airPinRef}
        data-theme="light"
        className="scene-pin relative flex min-h-screen flex-col justify-between bg-white pt-[calc(var(--nav-height)+28px)] pb-12 text-[#1D1D1F]"
      >
        <div className="mx-auto w-full max-w-[1440px] px-[var(--gutter)]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="tech-label text-[#86868B]">CHAPTER 02B · MACBOOK AIR (M5)</span>
              <h3 className="display-sub mt-1.5 text-[#1D1D1F]">Thin. Light. Powerful.</h3>
            </div>
            <button
              type="button"
              onClick={() => onWatchFilm(airFilm)}
              className="tech-label inline-flex items-center gap-2 rounded-full border border-black/20 px-4 py-1.5 text-[#1D1D1F] transition hover:border-black"
            >
              <span>WATCH MACBOOK AIR FILM</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>

        {/* Horizontal Track on Desktop / Clean Responsive Grid on Mobile */}
        <div className="mt-6 flex-1 overflow-hidden">
          <div
            ref={airTrackRef}
            className="flex flex-col gap-6 px-[var(--gutter)] md:h-[68vh] md:w-max md:flex-row md:items-center md:gap-10"
          >
            <article className="flex w-full shrink-0 flex-col justify-between overflow-hidden rounded-3xl bg-[#F5F5F7] p-6 md:h-full md:w-[68vw] md:max-w-[920px]">
              <div className="flex items-center justify-between">
                <span className="tech-label text-[#86868B]">01 · ALUMINIUN SILHOUETTE</span>
                <span className="tech-label text-[#86868B]">M5 · 13″ & 15″</span>
              </div>
              <img
                src="/assets/images/mac/air-hero.webp"
                alt="MacBook Air M5 isolated studio view"
                className="air-panel-img mx-auto my-auto max-h-[44vh] w-auto object-contain"
              />
              <p className="compact-spec text-[#424245]">
                Fanless precision milled from 100% recycled aluminium.
              </p>
            </article>

            <article className="flex w-full shrink-0 flex-col justify-between overflow-hidden rounded-3xl bg-[#FAFAFA] p-6 md:h-full md:w-[74vw] md:max-w-[980px]">
              <span className="tech-label text-[#86868B]">02 · RAZOR-THIN PROFILE</span>
              <img
                src="/assets/images/mac/air-design-profile.webp"
                alt="MacBook Air ultra-thin side profile enclosure"
                className="air-panel-img mx-auto my-auto max-h-[42vh] w-full object-contain"
              />
              <p className="compact-spec text-[#424245]">
                Engineered for effortless balance across 13-inch and 15-inch displays.
              </p>
            </article>

            <article className="flex w-full shrink-0 flex-col justify-between overflow-hidden rounded-3xl bg-[#F5F5F7] p-6 md:h-full md:w-[58vw] md:max-w-[780px]">
              <span className="tech-label text-[#86868B]">03 · TWO DIMENSIONS</span>
              <img
                src="/assets/images/mac/air-sizes.webp"
                alt="MacBook Air 13-inch and 15-inch side-by-side"
                className="air-panel-img mx-auto my-auto max-h-[45vh] w-full rounded-2xl object-cover"
              />
              <p className="compact-spec text-[#424245]">
                All-day battery endurance built for Apple Intelligence.
              </p>
            </article>

            <article className="flex w-full shrink-0 flex-col justify-between overflow-hidden rounded-3xl bg-black p-6 text-white md:h-full md:w-[64vw] md:max-w-[880px]">
              <span className="tech-label text-[#86868B]">04 · M5 SILICON & FILM</span>
              <div className="grid flex-1 grid-cols-1 gap-4 py-3 sm:grid-cols-2 sm:items-center">
                <img
                  src="/assets/images/mac/air-chip.webp"
                  alt="Apple M5 silicon architecture"
                  className="aspect-[16/10] w-full rounded-2xl object-cover"
                />
                <AppleHlsVideo
                  hlsUrl={HLS_STREAMS.macbookAir}
                  posterSrc="/assets/images/mac/air-portable.webp"
                  posterAlt="MacBook Air M5 official HLS film"
                  label="MACBOOK AIR M5 · HLS FILM"
                  className="rounded-2xl"
                />
              </div>
              <p className="compact-spec text-[#A1A1A6]">
                Superfast M5 CPU, GPU, and Neural Engine in complete silence.
              </p>
            </article>
          </div>
        </div>
      </div>

      {/* ACT 2C — MacBook Pro M6 & PROLED XDR Display */}
      <div
        ref={proPinRef}
        data-theme="dark"
        className="scene-pin relative flex min-h-screen flex-col justify-between bg-black px-[var(--gutter)] pt-[calc(var(--nav-height)+24px)] pb-18 text-[#F5F5F7]"
      >
        <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between gap-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="tech-label text-[#86868B]">CHAPTER 02C · MACBOOK PRO</span>
              <h3 className="display-chapter mt-2 text-white">Made for what comes next.</h3>
            </div>
            <div className="max-w-md">
              <p className="text-[15px] leading-relaxed text-[#A1A1A6] sm:text-[17px]">
                Available with M6 silicon and the landmark PROLED XDR Display in a precision dark
                aluminium enclosure.
              </p>
              <button
                type="button"
                onClick={() => onWatchFilm(mbpFilm)}
                className="tech-label mt-3 inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-1.5 text-white transition hover:border-white hover:bg-white hover:text-black"
              >
                <span>WATCH MACBOOK PRO FILM</span>
                <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>

          <div className="relative flex-1 min-h-[440px] sm:min-h-[520px] overflow-hidden rounded-3xl border border-white/10 bg-[#050507]">
            <div ref={proStartRef} className="absolute inset-0 flex items-center justify-center p-6">
              <img
                src="/assets/images/mac/pro-hero-start.webp"
                alt="MacBook Pro silhouette illuminated in dark studio"
                className="max-h-full w-full object-contain"
              />
            </div>

            <div
              ref={proHeroRef}
              style={reducedMotion ? undefined : { clipPath: 'inset(100% 0% 0% 0%)' }}
              className={`${
                reducedMotion ? 'hidden' : 'absolute inset-0'
              } flex items-center justify-center bg-black p-6`}
            >
              <img
                src="/assets/images/mac/pro-hero.webp"
                alt="MacBook Pro with PROLED XDR Display"
                className="max-h-full w-full object-contain"
              />
            </div>

            <div
              ref={proProledRef}
              style={
                reducedMotion
                  ? { opacity: 0, pointerEvents: 'none' }
                  : { clipPath: 'inset(0% 0% 100% 0%)' }
              }
              className="absolute inset-0 flex items-center justify-center bg-black p-6"
            >
              <img
                src="/assets/images/mac/pro-proled.webp"
                alt="MacBook Pro PROLED XDR display visual"
                className="max-h-full w-full object-contain"
              />
            </div>

            <div
              ref={proChipRef}
              style={reducedMotion ? undefined : { clipPath: 'inset(100% 0% 0% 0%)' }}
              className={`${
                reducedMotion ? 'relative mt-6' : 'absolute inset-0'
              } grid grid-cols-1 gap-4 bg-black p-4 md:grid-cols-12`}
            >
              <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D10] p-4 md:col-span-5">
                <img
                  src="/assets/images/mac/pro-chip.webp"
                  alt="Apple silicon architecture for MacBook Pro"
                  className="aspect-[16/9] w-full rounded-xl object-cover"
                />
                <div className="pt-4">
                  <p className="tech-label text-[#86868B]">PROLED XDR & M6 SILICON</p>
                  <p className="mt-1.5 text-sm text-[#D2D2D7]">
                    Extreme dynamic range contrast paired with sustained studio throughput.
                  </p>
                </div>
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/10 md:col-span-7">
                <AppleHlsVideo
                  hlsUrl={HLS_STREAMS.macbookPro}
                  posterSrc="/assets/images/mac/pro-proled.webp"
                  posterAlt="MacBook Pro with PROLED XDR Display product film"
                  label="MACBOOK PRO · PROLED XDR HLS"
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ACT 2D — iMac Chromatic Canvas */}
      <div
        ref={imacPinRef}
        data-theme="light"
        className="scene-pin relative flex min-h-screen flex-col justify-between bg-[#F5F5F7] px-[var(--gutter)] pt-[calc(var(--nav-height)+24px)] pb-18 text-[#1D1D1F]"
      >
        <div
          ref={imacBgRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#F5F5F7]"
        />

        <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between gap-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="tech-label text-[#86868B]">CHAPTER 02D · IMAC</span>
              <h3 className="display-sub mt-1.5 text-[#1D1D1F]">
                Colour becomes the room.
              </h3>
            </div>
            <div className="flex items-center gap-2">
              {IMAC_SWATCHES.map((s) => (
                <span
                  key={s.name}
                  className="tech-label rounded-full border border-black/10 bg-white/80 px-3 py-1 text-[#424245]"
                >
                  {s.name}
                </span>
              ))}
            </div>
          </div>

          <div className="relative flex-1 min-h-[420px] sm:min-h-[500px] overflow-hidden rounded-3xl bg-white shadow-xl">
            <img
              src="/assets/images/mac/imac-end.webp"
              alt="iMac all-in-one desktop display lineup"
              className="h-full w-full object-cover"
            />
            {IMAC_SWATCHES.map((swatch, idx) => (
              <div
                key={swatch.name}
                ref={(el) => {
                  imacLayersRef.current[idx] = el;
                }}
                style={
                  reducedMotion
                    ? { opacity: 0, pointerEvents: 'none' }
                    : { clipPath: 'inset(0% 100% 0% 0%)' }
                }
                className="absolute inset-0 bg-white"
              >
                <img
                  src={swatch.src}
                  alt={`iMac in ${swatch.name}`}
                  className="h-full w-full object-cover"
                />
                <span className="tech-label absolute bottom-5 left-5 rounded-full bg-white/85 px-4 py-1.5 text-[#1D1D1F] backdrop-blur-md">
                  IMAC · {swatch.name.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
