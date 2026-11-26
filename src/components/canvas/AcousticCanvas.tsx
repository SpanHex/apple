'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { getLenis } from '@/animations/scrollClock';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface AcousticCanvasProps {
  dark?: boolean;
  className?: string;
}

export function AcousticCanvas({ dark = false, className = '' }: AcousticCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let visible = false;
    let phase = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.52;
      const maxR = Math.min(w, h) * 0.58;
      const lenis = getLenis();
      const velocity = lenis ? Math.min(1.6, Math.abs(lenis.velocity) * 0.04) : 0;

      const rings = 9;
      for (let i = 0; i < rings; i++) {
        const progress = ((i / rings) + (reducedMotion ? 0 : phase * 0.04)) % 1;
        const radius = 56 + progress * maxR;
        const alpha = (1 - progress) * (dark ? 0.22 : 0.16);
        const wobble = reducedMotion ? 0 : Math.sin(phase * 1.4 + i) * (2 + velocity * 5);

        ctx.beginPath();
        ctx.arc(cx, cy, Math.max(10, radius + wobble), 0, Math.PI * 2);
        ctx.strokeStyle = dark
          ? `rgba(245, 245, 247, ${alpha.toFixed(3)})`
          : `rgba(29, 29, 31, ${alpha.toFixed(3)})`;
        ctx.lineWidth = i % 3 === 0 ? 1.25 : 0.75;
        ctx.stroke();
      }
    };

    resize();
    draw();

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const onTick = () => {
      if (!visible || reducedMotion) return;
      phase += 0.032;
      draw();
    };

    gsap.ticker.add(onTick);
    window.addEventListener('resize', resize);

    return () => {
      observer.disconnect();
      gsap.ticker.remove(onTick);
      window.removeEventListener('resize', resize);
    };
  }, [dark, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
