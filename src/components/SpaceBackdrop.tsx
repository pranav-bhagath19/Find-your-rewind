import { useEffect, useRef, useState } from 'react';
import { useThemePreset } from '../contexts/ThemePresetContext';

const DEAD_PIXELS_KEY = 'all-rewinds-dead-pixels-poster';

interface DeadPixelSpec {
  id: number;
  x: string;
  y: string;
  size: number;
  color: string;
  flicker: boolean;
}

const DEAD_PIXELS: DeadPixelSpec[] = [
  { id: 1, x: '6%', y: '18%', size: 3, color: 'var(--px-red)', flicker: true },
  { id: 2, x: '91%', y: '14%', size: 2, color: 'var(--px-green)', flicker: false },
  { id: 3, x: '16%', y: '44%', size: 2, color: 'var(--px-blue)', flicker: false },
  { id: 4, x: '84%', y: '39%', size: 3, color: 'var(--px-white)', flicker: true },
  { id: 5, x: '10%', y: '71%', size: 2, color: 'var(--px-red)', flicker: false },
  { id: 6, x: '93%', y: '66%', size: 3, color: 'var(--px-blue)', flicker: true },
  { id: 7, x: '27%', y: '86%', size: 2, color: 'var(--px-green)', flicker: false },
  { id: 8, x: '76%', y: '89%', size: 2, color: 'var(--px-white)', flicker: false },
];

export function SpaceBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { fxEnabled } = useThemePreset();

  const [foundIds, setFoundIds] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem(DEAD_PIXELS_KEY);
      return raw ? (JSON.parse(raw) as number[]) : [];
    } catch {
      return [];
    }
  });
  const [toast, setToast] = useState<string | null>(null);

  const handlePixelClick = (id: number) => {
    setFoundIds((prev) => {
      const next = prev.includes(id) ? prev : [...prev, id];
      try {
        localStorage.setItem(DEAD_PIXELS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      setToast(`DEAD PIXEL FOUND ${next.length}/${DEAD_PIXELS.length}`);
      return next;
    });
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches || !fxEnabled;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize, { passive: true });

    const stars = Array.from({ length: 120 }, (_, i) => {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const rx = s1 - Math.floor(s1);
      const ry = s2 - Math.floor(s2);
      return {
        x: rx,
        y: ry,
        fourPoint: i % 9 === 0,
        size: i % 9 === 0 ? 3 : i % 4 === 0 ? 1.5 : 1,
        baseAlpha: 0.25 + (i % 5) * 0.12,
        phase: (i * 0.73) % (Math.PI * 2),
        speed: 0.6 + (i % 4) * 0.35,
      };
    });

    let rafId = 0;

    const draw = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#EDE6D3';

      for (const s of stars) {
        const px = s.x * width;
        const py = s.y * height;
        const twinkle = reducedMotion ? 0 : Math.sin(timeSec * s.speed + s.phase) * 0.28;
        ctx.globalAlpha = Math.max(0.08, Math.min(0.85, s.baseAlpha + twinkle));

        if (s.fourPoint) {
          ctx.fillRect(px - s.size, py, s.size * 2 + 1, 1);
          ctx.fillRect(px, py - s.size, 1, s.size * 2 + 1);
        } else {
          ctx.fillRect(px, py, s.size, s.size);
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      if (!document.hidden) {
        draw(now * 0.001);
      }
      if (!reducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    draw(0);
    if (!reducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener('resize', onResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [fxEnabled]);

  return (
    <>
      {/* Fixed twinkling starfield */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* Film grain + scanlines (hidden when FX off) */}
      <div className="grain-overlay" aria-hidden="true" />
      <div className="scanlines-overlay" aria-hidden="true" />

      {/* 8 deterministic page-level dead pixels */}
      {fxEnabled && (
        <div className="fixed inset-0 pointer-events-none z-30">
          {DEAD_PIXELS.map((dp) => {
            const isFound = foundIds.includes(dp.id);
            return (
              <button
                key={dp.id}
                type="button"
                onClick={() => handlePixelClick(dp.id)}
                aria-label={`Inspect dead pixel ${dp.id} of ${DEAD_PIXELS.length}`}
                className={`pointer-events-auto absolute p-2 -m-2 cursor-crosshair focus-visible:outline-accent ${
                  dp.flicker && !isFound ? 'dead-px-flicker' : ''
                }`}
                style={{ left: dp.x, top: dp.y }}
              >
                <span
                  className="block"
                  style={{
                    width: dp.size,
                    height: dp.size,
                    backgroundColor: isFound ? 'var(--px-green)' : dp.color,
                  }}
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Dead pixel toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 right-4 z-50 panel px-3 py-2 text-xs text-accent bg-ink"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {toast}
        </div>
      )}
    </>
  );
}
