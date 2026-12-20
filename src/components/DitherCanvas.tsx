import { useEffect, useRef } from 'react';
import { useThemePreset } from '../contexts/ThemePresetContext';

const BAYER_4X4 = [
  [0 / 16, 8 / 16, 2 / 16, 10 / 16],
  [12 / 16, 4 / 16, 14 / 16, 6 / 16],
  [3 / 16, 11 / 16, 1 / 16, 9 / 16],
  [15 / 16, 7 / 16, 13 / 16, 5 / 16],
];

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [255, 197, 49];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function DitherCanvas({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { accent } = useThemePreset();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 160;
    const H = 160;
    canvas.width = W;
    canvas.height = H;

    const img = ctx.createImageData(W, H);
    const data = img.data;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const styles = getComputedStyle(document.documentElement);
    const accentHex = styles.getPropertyValue('--accent').trim() || '#FFC531';
    const inkHex = styles.getPropertyValue('--bg-ink').trim() || '#07080A';
    const [ar, ag, ab] = hexToRgb(accentHex);
    const [ir, ig, ib] = hexToRgb(inkHex);

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    io.observe(canvas);

    let rafId = 0;
    let angle = 0.4;
    let lastTime = 0;

    // Precompute tilt trig for the ring plane (tilted 24 deg)
    const tilt = 0.42;
    const cosT = Math.cos(tilt);
    const sinT = Math.sin(tilt);
    const roll = -0.28;
    const cosR = Math.cos(roll);
    const sinR = Math.sin(roll);

    const drawFrame = () => {
      const cx = W * 0.5;
      const cy = H * 0.5;
      const R = 38;
      const rInner = 52;
      const rOuter = 74;

      // Light direction
      const lx = -0.58;
      const ly = -0.52;
      const lz = 0.62;

      for (let py = 0; py < H; py++) {
        for (let px = 0; px < W; px++) {
          const idx = (py * W + px) * 4;
          const dx = px - cx;
          const dy = py - cy;

          // Rotate screen coords by roll angle for tilted ring
          const rx = dx * cosR - dy * sinR;
          const ry = dx * sinR + dy * cosR;

          const dist2 = rx * rx + ry * ry;
          const inSphere = dist2 <= R * R;
          const sz = inSphere ? Math.sqrt(Math.max(0, R * R - dist2)) : -1;

          // Check ring intersection (plane y' = 0 tilted by tilt)
          const ringY = ry / sinT;
          const ringDist = Math.sqrt(rx * rx + ringY * ringY);
          const inRing = ringDist >= rInner && ringDist <= rOuter;
          const ringZ = -ringY * cosT; // positive = in front of planet

          let lum = 0;
          let hasPixel = false;

          if (inRing && (!inSphere || ringZ > sz)) {
            // Ring shading with subtle bands
            const band = Math.sin((ringDist - rInner) * 0.55) * 0.16;
            const ringLight = 0.52 + (rx / rOuter) * -0.22 + band;
            lum = Math.max(0.08, Math.min(0.95, ringLight));
            hasPixel = true;
          } else if (inSphere) {
            const nx = rx / R;
            const ny = ry / R;
            const nz = sz / R;

            // Rotating surface noise / bands
            const lon = Math.atan2(nx, nz) + angle;
            const band = Math.sin(ny * 7.5 + Math.sin(lon * 2) * 0.5) * 0.12;
            const diff = Math.max(0, nx * lx + ny * ly + nz * lz);
            lum = Math.max(0.04, Math.min(0.98, diff * 0.92 + 0.08 + band * (diff + 0.2)));
            hasPixel = true;
          }

          if (hasPixel) {
            const threshold = BAYER_4X4[py & 3][px & 3];
            if (lum > threshold) {
              data[idx] = ar;
              data[idx + 1] = ag;
              data[idx + 2] = ab;
              data[idx + 3] = 255;
            } else {
              data[idx] = ir;
              data[idx + 1] = ig;
              data[idx + 2] = ib;
              data[idx + 3] = 255;
            }
          } else {
            data[idx] = ir;
            data[idx + 1] = ig;
            data[idx + 2] = ib;
            data[idx + 3] = 0;
          }
        }
      }

      ctx.putImageData(img, 0, 0);
    };

    const tick = (now: number) => {
      if (!document.hidden && isVisible && now - lastTime > 66) {
        angle += 0.04;
        lastTime = now;
        drawFrame();
      }
      if (!reducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    drawFrame();
    if (!reducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      io.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [accent]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ imageRendering: 'pixelated' }}
      aria-label="Ordered-dithered rotating ringed planet"
    />
  );
}
