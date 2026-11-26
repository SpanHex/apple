'use client';

import { useCallback, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { OpeningLoader } from '@/components/loader/OpeningLoader';
import { TopNav } from '@/components/navigation/TopNav';
import { ChapterHud } from '@/components/navigation/ChapterHud';
import { DesktopCursor } from '@/components/navigation/DesktopCursor';
import { FilmModal, type FilmReference } from '@/components/video/FilmModal';
import { PreludeHero } from '@/components/chapters/PreludeHero';
import { ChapterIPhone } from '@/components/chapters/ChapterIPhone';
import { ChapterMac } from '@/components/chapters/ChapterMac';
import { ChapterIPad } from '@/components/chapters/ChapterIPad';
import { ChapterWatch } from '@/components/chapters/ChapterWatch';
import { ChapterAirPods } from '@/components/chapters/ChapterAirPods';
import { ChapterVisionPro } from '@/components/chapters/ChapterVisionPro';
import { ChapterEcosystem } from '@/components/chapters/ChapterEcosystem';
import { ProductArchive } from '@/components/archive/ProductArchive';
import { OfficialFilmsShelf } from '@/components/archive/OfficialFilmsShelf';
import { EpilogueFooter } from '@/components/footer/EpilogueFooter';

gsap.registerPlugin(ScrollTrigger);

const resolveTriggerTarget = (el: HTMLElement): HTMLElement =>
  el.parentElement?.classList.contains('pin-spacer') ? el.parentElement : el;

export function ExperienceShell() {
  useSmoothScroll();

  const [loaderReady, setLoaderReady] = useState(false);
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [isDarkSurface, setIsDarkSurface] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeFilm, setActiveFilm] = useState<FilmReference | null>(null);

  const handleLoaderComplete = useCallback(() => {
    setLoaderReady(true);
  }, []);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });

    const ctx = gsap.context(() => {
      // Global scroll progress indicator
      ScrollTrigger.create({
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        refreshPriority: -2,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      });

      // Chapter HUD index tracking across pin-spacers
      const chapterElements = Array.from(
        document.querySelectorAll<HTMLElement>('[data-chapter]')
      );
      chapterElements.forEach((el) => {
        const idx = Number(el.dataset.chapter || 0);
        ScrollTrigger.create({
          trigger: resolveTriggerTarget(el),
          start: 'top 45%',
          end: 'bottom 45%',
          refreshPriority: -1,
          onToggle: (self) => {
            if (self.isActive) {
              setActiveChapterIndex(idx);
            }
          },
        });
      });

      // Polarity tracking for TopNav and ChapterHud across light and dark sub-acts
      const themeElements = Array.from(
        document.querySelectorAll<HTMLElement>('[data-theme]')
      );
      themeElements.forEach((el) => {
        const theme = el.dataset.theme === 'dark';
        ScrollTrigger.create({
          trigger: resolveTriggerTarget(el),
          start: 'top 64px',
          end: 'bottom 64px',
          refreshPriority: -1,
          onToggle: (self) => {
            if (self.isActive) {
              setIsDarkSurface(theme);
            }
          },
        });
      });
    });

    const onSurfaceTheme = (e: Event) => {
      const detail = (e as CustomEvent<{ dark?: boolean }>).detail;
      if (typeof detail?.dark === 'boolean') {
        setIsDarkSurface(detail.dark);
      }
    };
    window.addEventListener('apple-surface-theme', onSurfaceTheme);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('apple-surface-theme', onSurfaceTheme);
      ctx.revert();
    };
  }, [loaderReady]);

  return (
    <>
      <OpeningLoader onComplete={handleLoaderComplete} />
      <DesktopCursor />
      <TopNav
        activeChapterIndex={activeChapterIndex}
        isDarkSurface={isDarkSurface}
        progress={scrollProgress}
      />
      <ChapterHud activeChapterIndex={activeChapterIndex} isDarkSurface={isDarkSurface} />

      <main>
        <PreludeHero ready={loaderReady} />
        <ChapterIPhone onWatchFilm={setActiveFilm} />
        <ChapterMac onWatchFilm={setActiveFilm} />
        <ChapterIPad />
        <ChapterWatch onWatchFilm={setActiveFilm} />
        <ChapterAirPods onWatchFilm={setActiveFilm} />
        <ChapterVisionPro />
        <ChapterEcosystem />
        <ProductArchive />
        <OfficialFilmsShelf onWatchFilm={setActiveFilm} />
      </main>

      <EpilogueFooter />
      <FilmModal film={activeFilm} onClose={() => setActiveFilm(null)} />
    </>
  );
}
