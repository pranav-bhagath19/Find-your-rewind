interface BarcodeProps {
  seed: string;
  height?: number;
  className?: string;
  color?: string;
}

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function Barcode({ seed, height = 22, className = '', color = 'currentColor' }: BarcodeProps) {
  let state = hashSeed(seed);
  const bars: { x: number; w: number }[] = [];
  let x = 0;

  while (x < 96) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const w = (state % 3) + 1;
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const gap = (state % 3) + 1;
    if (x + w <= 96) {
      bars.push({ x, w });
    }
    x += w + gap;
  }

  return (
    <svg
      viewBox={`0 0 96 ${height}`}
      height={height}
      className={className}
      fill={color}
      aria-hidden="true"
    >
      {bars.map((b, i) => (
        <rect key={i} x={b.x} y={0} width={b.w} height={height} />
      ))}
    </svg>
  );
}
