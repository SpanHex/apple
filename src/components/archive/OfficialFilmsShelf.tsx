'use client';

import { OFFICIAL_FILMS } from '@/data/products';
import { type FilmReference } from '@/components/video/FilmModal';

interface OfficialFilmsShelfProps {
  onWatchFilm: (film: FilmReference) => void;
}

export function OfficialFilmsShelf({ onWatchFilm }: OfficialFilmsShelfProps) {
  return (
    <section
      aria-label="Official Apple Product Films"
      data-theme="light"
      className="border-t border-[#E8E8ED] bg-[#F5F5F7] px-[var(--gutter)] py-20 text-[#1D1D1F]"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="tech-label text-[#86868B]">MOTION ARCHIVE · PRODUCT FILMS</span>
            <h3 className="display-sub mt-2 text-[#1D1D1F]">
              Directed product films.
            </h3>
          </div>
          <p className="compact-spec max-w-md text-[#424245]">
            Official Apple keynote chapters and studio product films — muted by default until you
            choose to watch.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {OFFICIAL_FILMS.map((film) => (
            <button
              key={film.id}
              type="button"
              onClick={() => onWatchFilm(film)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E8E8ED] bg-white text-left transition duration-300 hover:-translate-y-0.5 hover:border-[#86868B]/50 hover:shadow-lg"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-black">
                <img
                  src={film.posterSrc}
                  alt={film.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/75 text-white backdrop-blur-md transition group-hover:bg-white group-hover:text-black">
                  <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor" aria-hidden="true">
                    <path d="M1 1.2L9 6L1 10.8V1.2Z" />
                  </svg>
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <span className="tech-label text-[#86868B]">{film.durationNote}</span>
                  <h4 className="font-display mt-1.5 text-base font-semibold tracking-tight text-[#1D1D1F]">
                    {film.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#424245]">{film.subtitle}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
