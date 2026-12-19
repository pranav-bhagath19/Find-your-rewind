const DEAD_PIXELS = [
  { top: '7%', left: '11%', size: 2, color: 'rgba(241, 245, 249, 0.55)', flicker: false },
  { top: '12%', left: '28%', size: 2, color: 'rgba(129, 140, 248, 0.75)', flicker: true },
  { top: '9%', left: '72%', size: 2, color: 'rgba(241, 245, 249, 0.45)', flicker: false },
  { top: '16%', left: '89%', size: 3, color: 'rgba(56, 189, 248, 0.65)', flicker: true },
  { top: '24%', left: '6%', size: 2, color: 'rgba(241, 245, 249, 0.35)', flicker: false },
  { top: '29%', left: '46%', size: 2, color: 'rgba(52, 211, 153, 0.6)', flicker: true },
  { top: '36%', left: '94%', size: 2, color: 'rgba(241, 245, 249, 0.4)', flicker: false },
  { top: '44%', left: '18%', size: 2, color: 'rgba(167, 139, 250, 0.65)', flicker: false },
  { top: '53%', left: '82%', size: 2, color: 'rgba(241, 245, 249, 0.45)', flicker: false },
  { top: '61%', left: '9%', size: 3, color: 'rgba(56, 189, 248, 0.5)', flicker: true },
  { top: '69%', left: '63%', size: 2, color: 'rgba(241, 245, 249, 0.35)', flicker: false },
  { top: '76%', left: '34%', size: 2, color: 'rgba(129, 140, 248, 0.6)', flicker: false },
  { top: '83%', left: '91%', size: 2, color: 'rgba(241, 245, 249, 0.4)', flicker: false },
  { top: '89%', left: '14%', size: 2, color: 'rgba(52, 211, 153, 0.5)', flicker: true },
  { top: '93%', left: '55%', size: 2, color: 'rgba(241, 245, 249, 0.35)', flicker: false },
];

export function DeadPixelField() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 dead-pixel-grid" aria-hidden="true">
      {DEAD_PIXELS.map((p, i) => (
        <span
          key={i}
          className={`absolute ${p.flicker ? 'dead-pixel-flicker' : ''}`}
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            animationDelay: p.flicker ? `${(i * 0.7) % 4}s` : undefined,
          }}
        />
      ))}
    </div>
  );
}
