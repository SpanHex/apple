'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface EcosystemCanvasProps {
  progressRef: React.MutableRefObject<number>;
  className?: string;
}

const NODE_COORDS: Array<[number, number]> = [
  [0.24, 0.34], // iPhone
  [0.5, 0.28],  // Mac
  [0.76, 0.36], // iPad
  [0.22, 0.68], // Watch
  [0.5, 0.72],  // AirPods
  [0.78, 0.66], // Vision Pro
];

const EDGES: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [0, 3],
  [1, 4],
  [2, 5],
  [3, 4],
  [4, 5],
  [0, 4],
  [1, 5],
];

export function EcosystemCanvas({ progressRef, className = '' }: EcosystemCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let visible = false;
    let clock = 0;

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

      const p = reducedMotion ? 1 : progressRef.current;
      const linkAlpha = Math.max(0, Math.min(1, (p - 0.18) / 0.55));
      if (linkAlpha <= 0.01) return;

      EDGES.forEach(([aIdx, bIdx], idx) => {
        const [ax, ay] = NODE_COORDS[aIdx];
        const [bx, by] = NODE_COORDS[bIdx];
        const x1 = ax * w;
        const y1 = ay * h;
        const x2 = bx * w;
        const y2 = by * h;
        const mx = (x1 + x2) * 0.5;
        const my = (y1 + y2) * 0.5 - Math.sin(idx + 1) * 28;

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.quadraticCurveTo(mx, my, x2, y2);
        ctx.strokeStyle = `rgba(134, 134, 139, ${(0.28 * linkAlpha).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 6]);
        ctx.stroke();
        ctx.setLineDash([]);

        if (!reducedMotion && linkAlpha > 0.35) {
          const t = ((clock * 0.25 + idx * 0.14) % 1);
          const u = 1 - t;
          const px = u * u * x1 + 2 * u * t * mx + t * t * x2;
          const py = u * u * y1 + 2 * u * t * my + t * t * y2;
          ctx.beginPath();
          ctx.arc(px, py, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(29, 29, 31, ${(0.55 * linkAlpha).toFixed(3)})`;
          ctx.fill();
        }
      });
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
      if (!visible) return;
      clock += 0.016;
      draw();
    };

    gsap.ticker.add(onTick);
    window.addEventListener('resize', resize);

    return () => {
      observer.disconnect();
      gsap.ticker.remove(onTick);
      window.removeEventListener('resize', resize);
    };
  }, [progressRef, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
