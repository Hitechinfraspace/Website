import { useCallback, useEffect, useRef, useState } from 'react';

const DEFAULT_FRAME_COUNT = 60;
const DEFAULT_FRAME_PATH = '/frames/frame_{frame}.webp';
const PRELOAD_CONCURRENCY = 4;

function getFrameUrl(framePath, index) {
  return framePath.replace('{frame}', String(index + 1).padStart(4, '0'));
}

/**
 * Draws a preloaded image sequence to a high-DPI canvas, smoothing frame changes
 * independently from scroll updates. Put numbered images in public/frames and
 * update frameCount/framePath when the sequence changes. Portrait frames use
 * contain framing so the full image remains visible.
 */
export default function ScrollFrameSequence({
  progress,
  frameCount = DEFAULT_FRAME_COUNT,
  framePath = DEFAULT_FRAME_PATH,
  fallbackSrc,
  className = '',
}) {
  const canvasRef = useRef(null);
  const framesRef = useRef([]);
  const currentFrameRef = useRef(0);
  const targetFrameRef = useRef(0);
  const scheduleRenderRef = useRef(null);
  const [loadResult, setLoadResult] = useState(null);
  const loadState = loadResult?.frameCount === frameCount && loadResult?.framePath === framePath
    ? loadResult.status
    : 'loading';

  const drawFrame = useCallback(() => {
    const canvas = canvasRef.current;
    const frames = framesRef.current;
    if (!canvas || !frames.length) return;

    const desiredIndex = Math.min(
      frames.length - 1,
      Math.max(0, Math.round(currentFrameRef.current)),
    );
    let image = frames[desiredIndex];

    if (!image) {
      for (let distance = 1; distance < frames.length && !image; distance += 1) {
        image = frames[desiredIndex - distance] || frames[desiredIndex + distance];
      }
    }

    if (!image?.naturalWidth || !image.naturalHeight) return;

    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;

    const pixelRatio = window.devicePixelRatio || 1;
    const pixelWidth = Math.round(bounds.width * pixelRatio);
    const pixelHeight = Math.round(bounds.height * pixelRatio);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }

    const context = canvas.getContext('2d');
    if (!context) return;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const scale = image.naturalHeight > image.naturalWidth
      ? Math.min(bounds.width / image.naturalWidth, bounds.height / image.naturalHeight)
      : Math.max(bounds.width / image.naturalWidth, bounds.height / image.naturalHeight);
    const drawWidth = image.naturalWidth * scale;
    const drawHeight = image.naturalHeight * scale;
    context.clearRect(0, 0, bounds.width, bounds.height);
    context.drawImage(
      image,
      (bounds.width - drawWidth) / 2,
      (bounds.height - drawHeight) / 2,
      drawWidth,
      drawHeight,
    );
  }, []);

  useEffect(() => {
    let rafId = null;
    let lastFrameTime = 0;

    const renderFrame = (timestamp) => {
      rafId = null;
      const elapsed = lastFrameTime ? Math.min(timestamp - lastFrameTime, 64) : 16;
      lastFrameTime = timestamp;

      const difference = targetFrameRef.current - currentFrameRef.current;
      const lerp = 1 - Math.exp(-elapsed / 85);
      currentFrameRef.current += difference * lerp;
      if (Math.abs(difference) < 0.02) {
        currentFrameRef.current = targetFrameRef.current;
      }

      drawFrame();
      if (Math.abs(targetFrameRef.current - currentFrameRef.current) >= 0.02) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        lastFrameTime = 0;
      }
    };

    const scheduleRender = () => {
      if (rafId === null) rafId = requestAnimationFrame(renderFrame);
    };

    scheduleRenderRef.current = scheduleRender;
    scheduleRender();

    return () => {
      scheduleRenderRef.current = null;
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [drawFrame]);

  useEffect(() => {
    const normalizedProgress = Math.min(1, Math.max(0, progress));
    targetFrameRef.current = normalizedProgress * (frameCount - 1);
    scheduleRenderRef.current?.();
  }, [frameCount, progress]);

  useEffect(() => {
    const frames = new Array(frameCount).fill(null);
    framesRef.current = frames;
    let cancelled = false;
    let nextIndex = 0;

    const loadFrame = (index) => new Promise((resolve) => {
      const image = new Image();
      image.decoding = 'async';
      image.onload = () => {
        if (!cancelled) {
          frames[index] = image;
          setLoadResult({ frameCount, framePath, status: 'ready' });
          scheduleRenderRef.current?.();
        }
        resolve();
      };
      image.onerror = () => {
        console.error(`[ScrollFrameSequence] Failed to load ${getFrameUrl(framePath, index)}`);
        resolve();
      };
      image.src = getFrameUrl(framePath, index);
    });

    const preloadWorker = async () => {
      while (!cancelled) {
        const index = nextIndex;
        nextIndex += 1;
        if (index >= frameCount) return;
        await loadFrame(index);
      }
    };

    Promise.all(
      Array.from(
        { length: Math.min(PRELOAD_CONCURRENCY, frameCount) },
        () => preloadWorker(),
      ),
    ).then(() => {
      if (!cancelled && !frames.some(Boolean)) {
        setLoadResult({ frameCount, framePath, status: 'error' });
      }
    });

    return () => {
      cancelled = true;
      if (framesRef.current === frames) framesRef.current = [];
    };
  }, [frameCount, framePath]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const scheduleRender = () => scheduleRenderRef.current?.();
    const observer = typeof ResizeObserver === 'undefined'
      ? null
      : new ResizeObserver(scheduleRender);
    observer?.observe(canvas);
    window.addEventListener('resize', scheduleRender);
    scheduleRender();

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', scheduleRender);
    };
  }, []);

  const fallbackUrl = fallbackSrc || getFrameUrl(framePath, 0);

  return (
    <div className={`absolute inset-0 overflow-hidden bg-slate-950 ${className}`}>
      <img
        src={fallbackUrl}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        onLoad={(event) => {
          const image = event.currentTarget;
          image.style.objectFit = image.naturalHeight > image.naturalWidth ? 'contain' : 'cover';
        }}
        onError={() => console.error(`[ScrollFrameSequence] Failed to load fallback frame ${fallbackUrl}`)}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 block h-full w-full"
      />
      <span className="sr-only" role="status" aria-live="polite">
        {loadState === 'loading'
          ? 'Loading hero frames'
          : loadState === 'error'
            ? 'Hero frames unavailable; showing fallback frame'
            : ''}
      </span>
    </div>
  );
}
