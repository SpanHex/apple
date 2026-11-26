'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface AppleHlsVideoProps {
  hlsUrl: string;
  posterSrc: string;
  posterAlt: string;
  className?: string;
  aspectClassName?: string;
  label?: string;
  scrubTimeRatio?: number | null;
  allowMobileAuto?: boolean;
}

export function AppleHlsVideo({
  hlsUrl,
  posterSrc,
  posterAlt,
  className = '',
  aspectClassName = 'aspect-video',
  label,
  scrubTimeRatio = null,
  allowMobileAuto = false,
}: AppleHlsVideoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const reducedMotion = useReducedMotion();

  const [isNearViewport, setIsNearViewport] = useState(false);
  const [isInViewport, setIsInViewport] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [userRequestedMobilePlay, setUserRequestedMobilePlay] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const nearTarget = el.closest('.scene-pin') || el;

    const nearObserver = new IntersectionObserver(
      ([entry]) => {
        setIsNearViewport(entry.isIntersecting);
      },
      { rootMargin: '400px 0px' }
    );

    const activeObserver = new IntersectionObserver(
      ([entry]) => {
        setIsInViewport(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    nearObserver.observe(nearTarget);
    activeObserver.observe(el);

    return () => {
      nearObserver.disconnect();
      activeObserver.disconnect();
    };
  }, []);

  const shouldMountStream =
    !reducedMotion &&
    !hasError &&
    isNearViewport &&
    (!isMobile || allowMobileAuto || userRequestedMobilePlay);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldMountStream) return;

    let destroyed = false;
    let hlsInstance: import('hls.js').default | null = null;

    const tryPlay = () => {
      if (destroyed || !isInViewport) return;
      if (scrubTimeRatio !== null) return;
      video.play().catch(() => {});
    };

    const onCanPlay = () => {
      if (!destroyed) {
        setIsReady(true);
        tryPlay();
      }
    };
    video.addEventListener('canplay', onCanPlay);

    (async () => {
      try {
        const { default: Hls } = await import('hls.js');
        if (destroyed) return;

        if (Hls.isSupported()) {
          const hls = new Hls({
            enableWorker: true,
            autoStartLoad: false,
            capLevelToPlayerSize: true,
            maxBufferLength: 12,
            maxMaxBufferLength: 24,
          });
          hlsInstance = hls;

          hls.on(Hls.Events.MANIFEST_PARSED, (_event, data) => {
            if (destroyed) return;
            const hevcSupported =
              typeof MediaSource !== 'undefined' &&
              MediaSource.isTypeSupported('video/mp4; codecs="hvc1.2.20000000.H93.B0"');

            if (!hevcSupported && data.levels?.length) {
              const avcIndexes = data.levels
                .map((lvl, idx) => ({
                  idx,
                  height: lvl.height || 0,
                  codec: lvl.videoCodec || '',
                }))
                .filter((l) => l.codec.includes('avc1') || !l.codec.includes('hvc1'));

              if (avcIndexes.length > 0) {
                const target =
                  avcIndexes.find((l) => l.height === 720) ||
                  avcIndexes.sort((a, b) => b.height - a.height)[0];
                hls.startLevel = target.idx;
                hls.currentLevel = target.idx;
                hls.nextLevel = target.idx;
              }
            }
            hls.startLoad();
            tryPlay();
          });

          hls.on(Hls.Events.ERROR, (_event, data) => {
            if (data.fatal && !destroyed) {
              setHasError(true);
              hls.destroy();
            }
          });

          hls.loadSource(hlsUrl);
          hls.attachMedia(video);
        } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
          video.src = hlsUrl;
          const onError = () => {
            if (!destroyed) setHasError(true);
          };
          video.addEventListener('error', onError, { once: true });
        }
      } catch {
        if (!destroyed) setHasError(true);
      }
    })();

    return () => {
      destroyed = true;
      setIsReady(false);
      video.removeEventListener('canplay', onCanPlay);
      video.pause();
      if (hlsInstance) {
        hlsInstance.destroy();
        hlsInstance = null;
      } else {
        video.removeAttribute('src');
        video.load();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hlsUrl, shouldMountStream]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isReady || scrubTimeRatio !== null) return;
    if (isInViewport) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isInViewport, isReady, scrubTimeRatio]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isReady || scrubTimeRatio === null) return;
    if (video.readyState < 2 || !Number.isFinite(video.duration) || video.duration <= 0) return;

    const clamped = Math.max(0, Math.min(1, scrubTimeRatio));
    const targetTime = clamped * Math.max(0.1, video.duration - 0.1);
    if (Math.abs(video.currentTime - targetTime) > 0.08 && !video.seeking) {
      video.currentTime = targetTime;
    }
  }, [scrubTimeRatio, isReady]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-black ${aspectClassName} ${className}`}
    >
      {/* Crisp local WebP poster underneath prevents any blank/loading frame */}
      <img
        src={posterSrc}
        alt={posterAlt}
        className="h-full w-full object-cover"
        decoding="async"
      />

      {shouldMountStream && (
        <video
          ref={videoRef}
          muted
          playsInline
          loop={scrubTimeRatio === null}
          preload="metadata"
          aria-label={posterAlt}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            isReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {isMobile && !allowMobileAuto && !userRequestedMobilePlay && !reducedMotion && (
        <button
          type="button"
          onClick={() => setUserRequestedMobilePlay(true)}
          className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-2 rounded-full bg-black/75 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.08em] text-white backdrop-blur-md transition hover:bg-black"
          aria-label={`Play Apple product film${label ? `: ${label}` : ''}`}
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-white" />
          PLAY FILM
        </button>
      )}

      {label && (
        <span className="tech-label pointer-events-none absolute left-4 bottom-4 z-10 rounded-full bg-black/55 px-3 py-1 text-white/85 backdrop-blur-md">
          {label}
        </span>
      )}
    </div>
  );
}
