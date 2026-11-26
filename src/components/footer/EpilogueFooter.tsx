'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { scrollToSection } from '@/animations/scrollClock';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function EpilogueFooter() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const wordmarkRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmarkRef.current,
        { yPercent: 24, opacity: 0.2 },
        {
          yPercent: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'center center',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <footer
      ref={sectionRef}
      id="epilogue"
      data-chapter="9"
      data-theme="dark"
      className="relative flex min-h-screen flex-col justify-between bg-black px-[var(--gutter)] pt-28 pb-14 text-[#F5F5F7]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <span className="tech-label text-[#86868B]">CHAPTER 09 · EPILOGUE</span>
          <span className="tech-label text-[#86868B]">THE EXPERIENCE CONTINUES</span>
        </div>

        <div ref={wordmarkRef} className="my-auto py-16 text-center">
          <p className="editorial-serif text-lg italic text-[#A1A1A6] sm:text-2xl">
            “Precision is what remains when every unnecessary gesture falls away.”
          </p>
          <h2 className="display-hero mt-6 text-white">
            <span className="block">THINK DIFFERENTLY.</span>
            <span className="block text-[#86868B]">EXPERIENCE EVERYTHING.</span>
          </h2>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection('prelude')}
              className="tech-label rounded-full border border-white/25 px-6 py-3 text-white transition hover:border-white hover:bg-white hover:text-black"
            >
              RETURN TO PRELUDE ↑
            </button>
            <a
              href="https://www.apple.com/in/"
              target="_blank"
              rel="noreferrer"
              className="tech-label rounded-full bg-white px-6 py-3 text-black transition hover:bg-[#E8E8ED]"
            >
              EXPLORE APPLE INDIA ↗
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-8 text-xs leading-relaxed text-[#86868B] md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="font-medium text-[#D2D2D7]">
              APPLE — THE ART OF TECHNOLOGY · Independent Non-Commercial Fan Concept
            </p>
            <p className="mt-2">
              This interactive exhibition is an independent creative homage celebrating industrial
              design, material photography, and human-centred engineering. It is not affiliated
              with, endorsed by, or presented as an official Apple Inc. website. All product names,
              photography, and video streams belong to Apple Inc.
            </p>
          </div>
          <div className="flex flex-wrap items-end justify-start gap-x-5 gap-y-2 md:col-span-5 md:justify-end">
            <a href="https://www.apple.com/in/iphone/" target="_blank" rel="noreferrer" className="hover:text-white">
              iPhone
            </a>
            <a href="https://www.apple.com/in/mac/" target="_blank" rel="noreferrer" className="hover:text-white">
              Mac
            </a>
            <a href="https://www.apple.com/in/ipad/" target="_blank" rel="noreferrer" className="hover:text-white">
              iPad
            </a>
            <a href="https://www.apple.com/in/watch/" target="_blank" rel="noreferrer" className="hover:text-white">
              Watch
            </a>
            <a href="https://www.apple.com/in/airpods/" target="_blank" rel="noreferrer" className="hover:text-white">
              AirPods
            </a>
            <a href="https://www.apple.com/apple-vision-pro/" target="_blank" rel="noreferrer" className="hover:text-white">
              Vision Pro
            </a>
            <a href="https://www.apple.com/in/newsroom/" target="_blank" rel="noreferrer" className="hover:text-white">
              Newsroom
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
