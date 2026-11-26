'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;
let isInitialized = false;

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function initScrollClock(reducedMotion: boolean): () => void {
  if (typeof window === 'undefined') return () => {};

  if (reducedMotion) {
    ScrollTrigger.config({ ignoreMobileResize: true });
    return () => {};
  }

  if (isInitialized && lenisInstance) {
    return () => {};
  }

  const lenis = new Lenis({
    lerp: 0.085,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.2,
    smoothWheel: true,
  });

  lenisInstance = lenis;
  isInitialized = true;

  // Single synchronized clock driving Lenis and ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);

  const onTick = (time: number) => {
    lenis.raf(time * 1000);
  };
  tickerCallback = onTick;

  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);
  ScrollTrigger.config({ ignoreMobileResize: true });

  // Pause smooth scrolling only until the brief opening loader releases
  if (document.body.dataset.loading === 'true') {
    lenis.stop();
  }

  return () => {
    if (tickerCallback) {
      gsap.ticker.remove(tickerCallback);
      tickerCallback = null;
    }
    lenis.destroy();
    lenisInstance = null;
    isInitialized = false;
  };
}

export function unlockScrollClock(): void {
  document.body.dataset.loading = 'false';
  if (lenisInstance) {
    lenisInstance.start();
  }
  ScrollTrigger.refresh();
}

export function scrollToSection(idOrSelector: string): void {
  const target =
    idOrSelector.startsWith('#') || idOrSelector.startsWith('.')
      ? document.querySelector<HTMLElement>(idOrSelector)
      : document.getElementById(idOrSelector);

  if (!target) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(target, {
      duration: 1.45,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
  } else {
    target.scrollIntoView({ behavior: 'auto', block: 'start' });
  }
}

export function prewarmNearbyImages(): void {
  if (typeof window === 'undefined') return;
  const schedule =
    window.requestIdleCallback || ((cb: () => void) => window.setTimeout(cb, 250));

  schedule(() => {
    const images = Array.from(document.querySelectorAll<HTMLImageElement>('img[data-prewarm="true"]'));
    images.forEach((img) => {
      if (img.complete && typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
    });
  });
}
