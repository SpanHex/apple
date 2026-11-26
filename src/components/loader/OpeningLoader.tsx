'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { unlockScrollClock } from '@/animations/scrollClock';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface OpeningLoaderProps {
  onComplete: () => void;
}

export function OpeningLoader({ onComplete }: OpeningLoaderProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const countRef = useRef<HTMLSpanElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    document.body.dataset.loading = 'true';

    if (reducedMotion) {
      setDismissed(true);
      unlockScrollClock();
      onComplete();
      return;
    }

    let cancelled = false;
    const progress = { value: 0 };

    const preloadOpeningAsset = new Promise<void>((resolve) => {
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = () => resolve();
      img.src = '/assets/images/hero/iphone-family.webp';
      // Safety ceiling so slow connections never stall the opening
      window.setTimeout(resolve, 900);
    });

    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();

    const tl = gsap.timeline();
    tl.to(progress, {
      value: 100,
      duration: 0.95,
      ease: 'power2.inOut',
      onUpdate: () => {
        if (countRef.current) {
          countRef.current.textContent = String(Math.round(progress.value)).padStart(3, '0');
        }
      },
    })
      .to(
        barRef.current,
        {
          scaleX: 1,
          duration: 0.95,
          ease: 'power2.inOut',
        },
        0
      )
      .fromTo(
        frameRef.current,
        { opacity: 0, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out' },
        0.08
      );

    const animDone = new Promise<void>((resolve) => {
      tl.eventCallback('onComplete', () => resolve());
    });

    Promise.all([preloadOpeningAsset, fontsReady, animDone]).then(() => {
      if (cancelled || !rootRef.current) return;

      gsap.timeline({
        onComplete: () => {
          if (cancelled) return;
          setDismissed(true);
          unlockScrollClock();
          onComplete();
        },
      })
        .to(frameRef.current, {
          opacity: 0,
          scale: 1.04,
          duration: 0.35,
          ease: 'power2.in',
        })
        .to(
          rootRef.current,
          {
            yPercent: -100,
            duration: 0.72,
            ease: 'power4.inOut',
          },
          '-=0.12'
        );
    });

    return () => {
      cancelled = true;
      tl.kill();
    };
  }, [onComplete, reducedMotion]);

  if (dismissed) return null;

  return (
    <div
      ref={rootRef}
      id="opening-loader"
      role="status"
      aria-live="polite"
      aria-label="Loading Apple — The Art of Technology"
      className="fixed inset-0 z-[200] flex flex-col justify-between bg-[#F5F5F7] px-[var(--gutter)] py-10 text-[#1D1D1F]"
    >
      <div className="flex items-center justify-between">
        <span className="tech-label text-[#86868B]">INDEPENDENT HARDWARE EXHIBITION</span>
        <span className="tech-label text-[#86868B]">NOV 2026 LINEUP</span>
      </div>

      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <div
          ref={frameRef}
          className="mb-8 w-52 overflow-hidden rounded-2xl border border-[#E8E8ED] bg-white p-2 shadow-sm sm:w-64"
        >
          <img
            src="/assets/images/hero/iphone-family.webp"
            alt="Apple hardware prelude frame"
            className="aspect-[16/10] w-full rounded-xl object-cover"
          />
        </div>
        <h2 className="font-display text-3xl font-semibold tracking-[-0.04em] text-[#1D1D1F] sm:text-5xl">
          APPLE
        </h2>
        <p className="tech-label mt-2 text-[#86868B]">THE ART OF TECHNOLOGY</p>
      </div>

      <div className="w-full">
        <div className="mb-3 flex items-end justify-between">
          <span className="tech-label text-[#86868B]">INITIALISING SEQUENCE</span>
          <span
            ref={countRef}
            className="font-mono-tech text-2xl font-medium tracking-tight text-[#1D1D1F]"
          >
            000
          </span>
        </div>
        <div className="h-[2px] w-full overflow-hidden bg-[#E8E8ED]">
          <div
            ref={barRef}
            style={{ transform: 'scaleX(0)' }}
            className="h-full w-full origin-left bg-[#1D1D1F]"
          />
        </div>
      </div>
    </div>
  );
}
