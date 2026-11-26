'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function DesktopCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const el = cursorRef.current;
    if (!el) return;

    const qx = gsap.quickTo(el, 'x', { duration: 0.22, ease: 'power3.out' });
    const qy = gsap.quickTo(el, 'y', { duration: 0.22, ease: 'power3.out' });

    let shown = false;

    const onMove = (e: PointerEvent) => {
      if (!shown) {
        shown = true;
        el.style.opacity = '1';
      }
      qx(e.clientX);
      qy(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(target?.closest('a, button, [data-cursor-interactive="true"]'));
      el.classList.toggle('scale-150', interactive);
    };

    const onLeave = () => {
      el.style.opacity = '0';
      shown = false;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[120] hidden h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#86868B]/60 opacity-0 mix-blend-difference transition-transform duration-200 md:flex"
    >
      <span className="h-1 w-1 rounded-full bg-white" />
    </div>
  );
}
