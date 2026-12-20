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
  { id: 0, top: '14%', left: '8%', size: 2, color: 'var(--color-px-red)', flicker: true },
  { id: 1, top: '22%', left: '88%', size: 2, color: 'var(--color-px-green)', flicker: false },
  { id: 2, top: '42%', left: '16%', size: 3, color: 'var(--color-px-blue)', flicker: false },
  { id: 3, top: '58%', left: '91%', size: 2, color: 'var(--color-px-white)', flicker: true },
  { id: 4, top: '76%', left: '11%', size: 2, color: 'var(--color-px-red)', flicker: false },
  { id: 5, top: '87%', left: '72%', size: 3, color: 'var(--color-px-green)', flicker: true },
];

export function SpaceBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const milkyRef = useRef<HTMLDivElement>(null);
  const neb1Ref = useRef<HTMLDivElement>(null);
  const neb2Ref = useRef<HTMLDivElement>(null);
  const neb3Ref = useRef<HTMLDivElement>(null);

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

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      if (reduced) return;
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onScroll = () => {
      if (reduced) return;
      const y = window.scrollY || 0;
      if (milkyRef.current) milkyRef.current.style.transform = `translate3d(0, ${-y * 0.04}px, 0) rotate(-22deg)`;
      if (neb1Ref.current) neb1Ref.current.style.transform = `translate3d(0, ${-y * 0.06}px, 0)`;
      if (neb2Ref.current) neb2Ref.current.style.transform = `translate3d(0, ${-y * 0.09}px, 0)`;
      if (neb3Ref.current) neb3Ref.current.style.transform = `translate3d(0, ${-y * 0.05}px, 0)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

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
        const driftX = reduced ? 0 : t * (s.layer + 1) * 1.4;
        const parallaxY = scrollY * (s.layer + 1) * 0.04;
        const cursorShiftX = reduced ? 0 : -pointerX * (s.layer + 1) * 2;
        const cursorShiftY = reduced ? 0 : -pointerY * (s.layer + 1) * 2;

        const px = (((s.x * w - driftX + cursorShiftX) % w) + w) % w;
        const py = (((s.y * h - parallaxY + cursorShiftY) % h) + h) % h;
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
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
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
        {/* Faint diagonal Milky Way band */}
        <div
          ref={milkyRef}
          className="absolute -inset-x-1/4 top-1/4 h-72 opacity-10"
          style={{
            transform: 'rotate(-22deg)',
            background:
              'linear-gradient(90deg, transparent, rgba(163, 168, 204, 0.7) 35%, rgba(124, 92, 255, 0.8) 55%, rgba(62, 230, 255, 0.6) 75%, transparent)',
            filter: 'blur(64px)',
          }}
        />

        {/* Three drifting nebula clouds (blurred 120px, 10-16% opacity) */}
        <div
          ref={neb1Ref}
          className="absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full opacity-15"
          style={{ background: '#7C5CFF', filter: 'blur(120px)' }}
        />
        <div
          ref={neb2Ref}
          className="absolute top-1/3 -right-28 w-[460px] h-[460px] rounded-full opacity-12"
          style={{ background: '#3EE6FF', filter: 'blur(120px)' }}
        />
        <div
          ref={neb3Ref}
          className="absolute -bottom-32 left-1/4 w-[480px] h-[480px] rounded-full opacity-12"
          style={{ background: '#FF5FA2', filter: 'blur(120px)' }}
        />

        {/* 160-star 3-layer canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      </div>

      {/* 6 deterministic clickable dead pixels */}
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
          className="fixed top-20 right-4 z-50 rounded-full glass-pill px-4 py-1.5 text-xs text-fg"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {toast}
        </div>
      )}
    </>
  );
}
