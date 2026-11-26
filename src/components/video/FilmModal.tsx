'use client';

import { useEffect, useRef } from 'react';
import { AppleHlsVideo } from './AppleHlsVideo';

export interface FilmReference {
  id: string;
  title: string;
  subtitle: string;
  youtubeId?: string;
  youtubeUrl?: string;
  startSeconds?: number;
  hlsUrl?: string;
  posterSrc: string;
  durationNote: string;
}

interface FilmModalProps {
  film: FilmReference | null;
  onClose: () => void;
}

export function FilmModal({ film, onClose }: FilmModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!film) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [film, onClose]);

  if (!film) return null;

  const embedUrl = film.youtubeId
    ? `https://www.youtube-nocookie.com/embed/${film.youtubeId}?rel=0&modestbranding=1${
        film.startSeconds ? `&start=${film.startSeconds}` : ''
      }`
    : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="film-modal-title"
      className="fixed inset-0 z-[150] flex items-center justify-center bg-black/88 p-4 backdrop-blur-xl sm:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[#0A0A0C] text-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div>
            <p className="tech-label text-[#86868B]">{film.durationNote}</p>
            <h3 id="film-modal-title" className="font-display text-lg font-semibold tracking-tight text-white">
              {film.title}
            </h3>
          </div>
          <div className="flex items-center gap-3">
            {film.youtubeUrl && (
              <a
                href={film.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="tech-label rounded-full border border-white/20 px-3.5 py-1.5 text-white/80 transition hover:border-white hover:text-white"
              >
                Open on YouTube
              </a>
            )}
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close product film modal"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-white hover:bg-white hover:text-black"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2 2L12 12M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        <div className="relative aspect-video w-full bg-black">
          {film.hlsUrl ? (
            <AppleHlsVideo
              hlsUrl={film.hlsUrl}
              posterSrc={film.posterSrc}
              posterAlt={film.title}
              allowMobileAuto
              className="h-full w-full"
            />
          ) : embedUrl ? (
            <iframe
              src={embedUrl}
              title={film.title}
              className="h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-3.5 text-xs text-[#86868B]">
          <span>{film.subtitle}</span>
          <span>Official Apple product film reference · Non-commercial fan archive</span>
        </div>
      </div>
    </div>
  );
}
