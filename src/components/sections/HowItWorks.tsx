import { useEffect, useRef } from 'react';

const steps = [
  {
    title: 'Find your Rewind',
    description: 'Browse by category or search to discover year-in-review pages from the tools you use.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.35-4.35" />
      </svg>
    ),
  },
  {
    title: 'Open in one click',
    description: 'Click "Open Rewind" to launch the official page in a new tab — no login walls, no tracking.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" y1="14" x2="21" y2="3" />
      </svg>
    ),
  },
  {
    title: 'Tick it off',
    description: 'Mark each Rewind as visited. Your progress saves locally — pick up where you left off.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <path d="M20 6L9 17l-5-5" />
      </svg>
    ),
  },
];

function Stars({ sectionRef }: { sectionRef: React.RefObject<HTMLElement | null> }) {
  const canvases = useRef<HTMLCanvasElement[]>([]);
  useEffect(() => {
    const wrap = sectionRef.current;
    if (!wrap) return;
    let width = wrap.clientWidth;
    let frame: number;
    let started = performance.now();
    let pointer: { time: number; from: { x: number; y: number }[]; x: number; y: number } | null = null;
    const offsets = [{ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }];
    const layers = [
      { count: 120, min: 0.6, max: 1.4 },
      { count: 90, min: 0.8, max: 1.8 },
      { count: 60, min: 1, max: 2.2 },
    ];
    let seed = 23123;
    const random = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    const stars = layers.map(l =>
      Array.from({ length: l.count }, () => ({
        x: random(),
        y: random(),
        r: l.min + random() * (l.max - l.min),
        blue: random() > 0.8,
      }))
    );
    function paint() {
      if (!wrap) return;
      width = wrap.clientWidth;
      canvases.current.forEach((canvas, i) => {
        canvas.width = width;
        canvas.height = 4003;
        const ctx = canvas.getContext('2d')!;
        ctx.shadowBlur = 8;
        ctx.shadowColor = 'rgba(190, 230, 255, 0.35)';
        stars[i].forEach(s => {
          ctx.beginPath();
          ctx.arc(s.x * width, s.y * 4003, s.r, 0, Math.PI * 2);
          ctx.fillStyle = s.blue ? '#bfe8ff' : 'rgba(250, 245, 245, 0.45)';
          ctx.fill();
        });
      });
    }
    paint();
    const resize = new ResizeObserver(paint);
    resize.observe(wrap!);
    function onMove(e: PointerEvent) {
      if (!wrap || width < 992) return;
      const r = wrap.getBoundingClientRect();
      pointer = {
        time: performance.now(),
        from: offsets.map(o => ({ ...o })),
        x: (e.clientX - r.left) / r.width - 0.5,
        y: (e.clientY - r.top) / 4003 - 0.5,
      };
    }
    function animate(now: number) {
      if (width >= 992) {
        canvases.current.forEach((c, i) => {
          if (pointer) {
            const t = Math.min(1, (now - pointer.time) / 600);
            const ease = 1 - (1 - t) ** 2;
            offsets[i] = {
              x: pointer.from[i].x + (pointer.x * (i + 1) * 6 - pointer.from[i].x) * ease,
              y: pointer.from[i].y + (pointer.y * (i + 1) * 6 - pointer.from[i].y) * ease,
            };
          } else {
            const progress = ((now - started) % 40000) / 20000;
            const drift = progress > 1 ? 2 - progress : progress;
            offsets[i] = { x: drift * (i + 1) * 2, y: drift * (i + 1) };
          }
          c.style.transform = `translate3d(${offsets[i].x}px, ${offsets[i].y}px, 0)`;
        });
      } else {
        canvases.current.forEach(c => { c.style.transform = 'none'; });
      }
      frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
    wrap.addEventListener('pointermove', onMove);
    return () => { cancelAnimationFrame(frame); resize.disconnect(); wrap.removeEventListener('pointermove', onMove); };
  }, [sectionRef]);
  return <div className="stars" aria-hidden="true">{[0, 1, 2].map(i => <canvas key={i} ref={(el: HTMLCanvasElement) => { canvases.current[i] = el; }} />)}</div>;
}

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section className="how-it-works" ref={sectionRef} aria-labelledby="how-it-works-title">
      <div className="blue-glow" />
      <Stars sectionRef={sectionRef} />
      <div className="container">
        <header className="section-header">
          <h2 id="how-it-works-title">How it works</h2>
          <p className="section-subtitle">Three steps to your year in review</p>
        </header>
        <div className="steps-grid">
          {steps.map((step, i) => (
            <article key={i} className="step-card">
              <div className="step-icon">{step.icon}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
              <div className="step-number">{i + 1} / 3</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
