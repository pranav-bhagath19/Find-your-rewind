import { useEffect, useRef } from 'react';

const SPECKS = [
  { x: '6%', y: '18%', size: 2, color: '#FF2A2A' },
  { x: '91%', y: '14%', size: 2, color: '#2AFF5A' },
  { x: '16%', y: '44%', size: 2, color: '#2A5AFF' },
  { x: '84%', y: '39%', size: 2, color: '#FFFFFF' },
  { x: '10%', y: '71%', size: 2, color: '#FF2A2A' },
  { x: '93%', y: '66%', size: 2, color: '#2A5AFF' },
];

export function SpaceBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0"
        aria-hidden="true"
      />
      <div className="grain-overlay" aria-hidden="true" />
      <div className="scanlines-overlay" aria-hidden="true" />
      <div className="fixed inset-0 pointer-events-none z-0 opacity-25" aria-hidden="true">
        {SPECKS.map((sp, i) => (
          <span
            key={i}
            className="absolute block"
            style={{
              left: sp.x,
              top: sp.y,
              width: sp.size,
              height: sp.size,
              backgroundColor: sp.color,
            }}
          />
        ))}
      </div>
    </>
  );
}
