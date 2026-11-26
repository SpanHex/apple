'use client';

import { useEffect, useRef, useState } from 'react';
import { CHAPTERS } from '@/data/products';
import { scrollToSection } from '@/animations/scrollClock';
import { MobileDrawer } from './MobileDrawer';

interface TopNavProps {
  activeChapterIndex: number;
  isDarkSurface: boolean;
  progress: number;
}

const NAV_CHAPTERS = CHAPTERS.filter((c) => c.id !== 'prelude' && c.id !== 'epilogue');

export function TopNav({ activeChapterIndex, isDarkSurface, progress }: TopNavProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.max(0, Math.min(1, progress))})`;
    }
  }, [progress]);

  const activeId = CHAPTERS[activeChapterIndex]?.id;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] h-[var(--nav-height)] transition-colors duration-500 ${
          isDarkSurface
            ? 'border-b border-white/10 bg-black/72 text-[#F5F5F7]'
            : 'border-b border-black/8 bg-[#F5F5F7]/78 text-[#1D1D1F]'
        } backdrop-blur-xl`}
      >
        <div
          ref={progressBarRef}
          aria-hidden="true"
          style={{ transform: 'scaleX(0)' }}
          className={`absolute top-0 left-0 h-[2px] w-full origin-left ${
            isDarkSurface ? 'bg-white/85' : 'bg-[#1D1D1F]'
          }`}
        />

        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-[var(--gutter)]">
          <a
            href="#prelude"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('prelude');
            }}
            className="flex items-baseline gap-2.5 text-left"
          >
            <span className="font-display text-base font-semibold tracking-[-0.03em]">APPLE</span>
            <span
              className={`tech-label hidden sm:inline ${
                isDarkSurface ? 'text-[#A1A1A6]' : 'text-[#86868B]'
              }`}
            >
              THE ART OF TECHNOLOGY
            </span>
          </a>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary chapters">
            {NAV_CHAPTERS.map((chapter) => {
              const isActive = activeId === chapter.id;
              return (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(chapter.id);
                  }}
                  className={`relative py-1 text-[12px] font-medium tracking-[-0.01em] transition-opacity ${
                    isActive ? 'opacity-100' : 'opacity-65 hover:opacity-100'
                  }`}
                >
                  {chapter.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[1px] w-full origin-left bg-current transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <span className="tech-label hidden md:inline opacity-65">
              {CHAPTERS[activeChapterIndex]?.number ?? '00'} / 09
            </span>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open chapter menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-chapter-drawer"
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-medium tracking-[0.06em] lg:hidden ${
                isDarkSurface
                  ? 'border-white/20 text-white hover:bg-white/10'
                  : 'border-black/15 text-[#1D1D1F] hover:bg-black/5'
              }`}
            >
              <span>CHAPTERS</span>
              <svg width="12" height="10" viewBox="0 0 12 10" fill="none" aria-hidden="true">
                <path d="M1 2H11M1 8H11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onSelectSection={(id) => scrollToSection(id)}
        links={CHAPTERS.map((c) => ({ id: c.id, label: c.label, number: c.number }))}
      />
    </>
  );
}
