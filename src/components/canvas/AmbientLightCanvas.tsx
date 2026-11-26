'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface AmbientLightCanvasProps {
  mode?: 'studio' | 'spatial' | 'obsidian';
  progress?: number;
  className?: string;
}

export function AmbientLightCanvas({
  mode = 'studio',
  progress = 0,
  className = '',
}: AmbientLightCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(progress);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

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

    const drawFrame = () => {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const p = progressRef.current;
      const drift = reducedMotion ? 0 : Math.sin(phase) * 0.08;

      if (mode === 'studio') {
        const cx = w * (0.5 + (p - 0.5) * 0.25 + drift);
        const cy = h * (0.42 + Math.cos(phase * 0.7) * 0.04);
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.62);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
        grad.addColorStop(0.55, 'rgba(255, 255, 255, 0.28)');
        grad.addColorStop(1, 'rgba(245, 245, 247, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      } else if (mode === 'spatial') {
        const cx = w * (0.5 + drift * 0.6);
        const cy = h * (0.48 - p * 0.08);
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.7);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
        grad.addColorStop(0.45, 'rgba(232, 232, 237, 0.45)');
        grad.addColorStop(1, 'rgba(250, 250, 250, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Subtle spatial horizon ellipse
        ctx.strokeStyle = 'rgba(29, 29, 31, 0.06)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.52, w * (0.36 + p * 0.14), h * (0.24 + p * 0.08), 0, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        const cx = w * (0.5 + drift * 0.5);
        const cy = h * 0.45;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.58);
        grad.addColorStop(0, 'rgba(92, 24, 38, 0.34)');
        grad.addColorStop(0.55, 'rgba(40, 18, 26, 0.14)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }
    };

    resize();
    drawFrame();

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const onTick = () => {
      if (!visible || reducedMotion) return;
      phase += 0.012;
      drawFrame();
    };

    gsap.ticker.add(onTick);
    window.addEventListener('resize', resize);

    return () => {
      observer.disconnect();
      gsap.ticker.remove(onTick);
      window.removeEventListener('resize', resize);
    };
  }, [mode, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
