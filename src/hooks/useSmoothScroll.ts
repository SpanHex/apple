'use client';

import { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initScrollClock, prewarmNearbyImages } from '@/animations/scrollClock';
import { useReducedMotion } from './useReducedMotion';

export function useSmoothScroll(): void {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const cleanup = initScrollClock(reducedMotion);

    let active = true;
    document.fonts?.ready.then(() => {
      if (active) {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
        prewarmNearbyImages();
      }
    });

    const onResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('orientationchange', onResize);

    return () => {
      active = false;
      window.removeEventListener('orientationchange', onResize);
      cleanup();
    };
  }, [reducedMotion]);
}
