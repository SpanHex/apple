'use client';

import { CHAPTERS } from '@/data/products';
import { scrollToSection } from '@/animations/scrollClock';

interface ChapterHudProps {
  activeChapterIndex: number;
  isDarkSurface: boolean;
}

export function ChapterHud({ activeChapterIndex, isDarkSurface }: ChapterHudProps) {
  const current = CHAPTERS[activeChapterIndex] ?? CHAPTERS[0];
  const hideOnFooter = activeChapterIndex === CHAPTERS.length - 1;

  return (
    <aside
      aria-label="Chapter progress"
      className={`fixed bottom-4 left-1/2 z-[90] hidden -translate-x-1/2 items-center gap-4 rounded-full border px-4 py-1.5 backdrop-blur-xl transition-all duration-500 md:inline-flex ${
        hideOnFooter ? 'pointer-events-none translate-y-4 opacity-0' : 'opacity-100'
      } ${
        isDarkSurface
          ? 'border-white/15 bg-black/65 text-[#F5F5F7]'
          : 'border-black/10 bg-white/82 text-[#1D1D1F] shadow-sm'
      }`}
    >
      <div className="flex items-baseline gap-2.5 pr-2">
        <span className="tech-label font-semibold" data-testid="hud-chapter-num">
          {current.number}
        </span>
        <span className="compact-spec whitespace-nowrap font-medium" data-testid="hud-chapter-title">
          {current.label} — {current.subtitle}
        </span>
      </div>

      <div className="flex items-center gap-1.5 border-l border-current/15 pl-3">
        {CHAPTERS.map((chapter, idx) => {
          const isActive = idx === activeChapterIndex;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => scrollToSection(chapter.id)}
              aria-label={`Jump to ${chapter.number} ${chapter.label}`}
              title={`${chapter.number} · ${chapter.label}`}
              className="group flex h-5 items-center px-0.5"
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'h-3.5 w-[3px] bg-current opacity-100'
                    : 'h-2 w-[2px] bg-current opacity-30 group-hover:h-3 group-hover:opacity-75'
                }`}
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
}
