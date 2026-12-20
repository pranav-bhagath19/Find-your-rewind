import { useEffect, useRef, useState } from 'react';

const DEAD_PIXELS_KEY = 'all-rewinds-dead-pixels';

interface DeadPixelDef {
  id: number;
  top: string;
  left: string;
  size: 2 | 3;
  color: string;
  flicker: boolean;
}

const DEAD_PIXELS: DeadPixelDef[] = [
  { id: 0, top: '8%', left: '7%', size: 2, color: 'var(--color-px-red)', flicker: true },
  { id: 1, top: '14%', left: '84%', size: 2, color: 'var(--color-px-green)', flicker: false },
  { id: 2, top: '21%', left: '22%', size: 3, color: 'var(--color-px-blue)', flicker: false },
  { id: 3, top: '26%', left: '93%', size: 2, color: 'var(--color-px-white)', flicker: true },
  { id: 4, top: '34%', left: '12%', size: 2, color: 'var(--color-px-green)', flicker: false },
  { id: 5, top: '39%', left: '68%', size: 2, color: 'var(--color-px-red)', flicker: false },
  { id: 6, top: '47%', left: '41%', size: 2, color: 'var(--color-bg)', flicker: false },
  { id: 7, top: '53%', left: '89%', size: 3, color: 'var(--color-px-blue)', flicker: true },
  { id: 8, top: '61%', left: '5%', size: 2, color: 'var(--color-px-white)', flicker: false },
  { id: 9, top: '67%', left: '57%', size: 2, color: 'var(--color-px-red)', flicker: false },
  { id: 10, top: '74%', left: '29%', size: 3, color: 'var(--color-px-green)', flicker: true },
  { id: 11, top: '81%', left: '77%', size: 2, color: 'var(--color-bg)', flicker: false },
  { id: 12, top: '88%', left: '16%', size: 2, color: 'var(--color-px-blue)', flicker: false },
  { id: 13, top: '92%', left: '63%', size: 2, color: 'var(--color-px-white)', flicker: false },
];

export function SpaceBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [foundIds, setFoundIds] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem(DEAD_PIXELS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return [];
  });
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Deterministic seeded PRNG for 160 stars in 3 depth layers
    let seed = 42069;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const stars = Array.from({ length: 160 }, (_, i) => {
      const layer = i < 70 ? 0 : i < 125 ? 1 : 2;
      return {
        x: rand(),
        y: rand(),
        layer,
        r: layer === 0 ? 0.7 : layer === 1 ? 1.0 : 1.35,
        alpha: 0.25 + rand() * 0.55,
        phase: rand() * Math.PI * 2,
        speed: 0.4 + rand() * 0.8,
        tint: rand() > 0.82 ? '#3EE6FF' : rand() > 0.7 ? '#A3A8CC' : '#F2F4FF',
      };
    });

    let shootingStar: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
    } | null = null;
    let nextShootAt = performance.now() + 8000 + Math.random() * 7000;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let raf = 0;
    const start = performance.now();

    const draw = (now: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const t = (now - start) / 1000;
      const scrollY = window.scrollY || 0;

      for (const s of stars) {
        const driftX = reduced ? 0 : t * (s.layer + 1) * 1.6;
        const parallaxY = scrollY * (s.layer + 1) * 0.04;
        const px = ((s.x * w - driftX) % w + w) % w;
        const py = ((s.y * h - parallaxY) % h + h) % h;
        const twinkle = reduced ? 1 : 0.65 + 0.35 * Math.sin(t * s.speed + s.phase);

        ctx.globalAlpha = s.alpha * twinkle;
        ctx.fillStyle = s.tint;
        ctx.fillRect(px, py, s.r * 1.6, s.r * 1.6);
      }

      if (!reduced) {
        if (!shootingStar && now >= nextShootAt) {
          shootingStar = {
            x: w * (0.2 + Math.random() * 0.6),
            y: h * (0.05 + Math.random() * 0.3),
            vx: 520,
            vy: 220,
            life: 0,
            maxLife: 0.55,
          };
          nextShootAt = now + 8000 + Math.random() * 7000;
        }
        if (shootingStar) {
          shootingStar.life += 1 / 60;
          const progress = shootingStar.life / shootingStar.maxLife;
          if (progress >= 1) {
            shootingStar = null;
          } else {
            const sx = shootingStar.x + shootingStar.vx * shootingStar.life;
            const sy = shootingStar.y + shootingStar.vy * shootingStar.life;
            ctx.globalAlpha = (1 - progress) * 0.85;
            ctx.strokeStyle = '#3EE6FF';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo(sx - 48, sy - 20);
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 1;
      if (!reduced && !document.hidden) {
        raf = requestAnimationFrame(draw);
      }
    };

    const onVisibility = () => {
      if (!document.hidden && !reduced) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(draw);
      } else {
        cancelAnimationFrame(raf);
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const handleDeadPixelClick = (id: number) => {
    setFoundIds((prev) => {
      const next = prev.includes(id) ? prev : [...prev, id];
      try {
        localStorage.setItem(DEAD_PIXELS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      setToast(`Dead pixel found (${next.length}/${DEAD_PIXELS.length})`);
      window.clearTimeout(toastTimer.current);
      toastTimer.current = window.setTimeout(() => setToast(null), 2600);
      return next;
    });
  };

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        {/* Soft off-center nebula gradients (8-14% opacity) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 55% 45% at 18% 12%, rgba(124, 92, 255, 0.13), transparent 70%), radial-gradient(ellipse 50% 40% at 85% 32%, rgba(42, 90, 255, 0.10), transparent 70%), radial-gradient(ellipse 50% 45% at 30% 82%, rgba(62, 230, 255, 0.08), transparent 70%)',
          }}
        />

        {/* 160-star 3-layer canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        {/* 3% CRT scanlines */}
        <div className="absolute inset-0 crt-scanlines" />
      </div>

      {/* 14 deterministic clickable dead pixels */}
      <div className="pointer-events-none fixed inset-0 z-10" aria-hidden="true">
        {DEAD_PIXELS.map((p) => {
          const isFound = foundIds.includes(p.id);
          return (
            <button
              key={p.id}
              type="button"
              tabIndex={-1}
              onClick={() => handleDeadPixelClick(p.id)}
              title="Dead pixel"
              className={`pointer-events-auto absolute p-0 border-0 ${p.flicker && !isFound ? 'dead-px-flicker' : ''}`}
              style={{
                top: p.top,
                left: p.left,
                width: p.size,
                height: p.size,
                backgroundColor: isFound ? 'var(--color-px-green)' : p.color,
              }}
            />
          );
        })}
      </div>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-16 right-4 z-50 rounded-button border border-border-hover bg-panel/95 px-3 py-1.5 text-xs text-fg shadow-lg backdrop-blur-md"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {toast}
        </div>
      )}
    </>
  );
}
