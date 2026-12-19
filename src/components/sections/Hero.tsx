import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSearchParams } from 'react-router-dom';
import rewinds from '../../data/rewinds.json';
import type { Rewind } from '../../types';

const allRewinds = rewinds as Rewind[];

function Starfield({ host }: { host: React.RefObject<HTMLElement | null> }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const layers = [...root.current!.children] as HTMLCanvasElement[];
    let frame: number;
    let interacted = false;
    let started = performance.now();
    const positions = layers.map(() => ({ x: 0, y: 0, fromX: 0, fromY: 0, tx: 0, ty: 0, t: 0 }));
    const stars = layers.map((_, i) =>
      Array.from({ length: [120, 90, 60][i] }, () => ({
        u: Math.random(),
        v: Math.random(),
        r: [0.6, 0.8, 1][i] + Math.random() * [0.8, 1, 1.2][i],
        blue: Math.random() >= 0.8,
      }))
    );
    function draw() {
      const w = host.current?.clientWidth ?? 0;
      const h = host.current?.clientHeight ?? 0;
      layers.forEach((canvas, i) => {
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d')!;
        ctx.shadowBlur = 8;
        ctx.shadowColor = 'rgba(190, 230, 255, 0.35)';
        for (const s of stars[i]) {
          ctx.beginPath();
          ctx.arc(s.u * w, s.v * h, s.r, 0, Math.PI * 2);
          ctx.fillStyle = s.blue ? '#bfe8ff' : 'rgba(250, 245, 245, 0.45)';
          ctx.fill();
        }
        ctx.shadowBlur = 0;
        for (let j = 0; j < Math.max(4, Math.floor(stars[i].length * 0.05)); j++) {
          const x = Math.random() * w;
          const y = Math.random() * h;
          const r = (0.6 + Math.random() * 1.8) * 2.2;
          const g = ctx.createRadialGradient(x, y, 0, x, y, r);
          g.addColorStop(0, 'rgba(255, 255, 255, 0.6)');
          g.addColorStop(0.5, 'rgba(160, 220, 255, 0.35)');
          g.addColorStop(1, 'transparent');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    }
    function move(e: PointerEvent) {
      if (window.innerWidth < 992) return;
      interacted = true;
      const r = host.current!.getBoundingClientRect();
      positions.forEach((p, i) => {
        p.fromX = p.x;
        p.fromY = p.y;
        p.tx = ((e.clientX - r.left) / r.width - 0.5) * (i + 1) * 6;
        p.ty = ((e.clientY - r.top) / r.height - 0.5) * (i + 1) * 6;
        p.t = performance.now();
      });
    }
    function tick(now: number) {
      positions.forEach((p, i) => {
        if (window.innerWidth < 992) {
          p.x = p.y = 0;
        } else if (!interacted) {
          const phase = ((now - started) / 20000) % 2;
          const f = phase <= 1 ? phase : 2 - phase;
          p.x = (i + 1) * 2 * f;
          p.y = (i + 1) * f;
        } else {
          const q = Math.min(1, (now - p.t) / 600);
          const ease = 1 - (1 - q) ** 2;
          p.x = p.fromX + (p.tx - p.fromX) * ease;
          p.y = p.fromY + (p.ty - p.fromY) * ease;
        }
        layers[i].style.transform = `translate(${p.x}px, ${p.y}px)`;
      });
      frame = requestAnimationFrame(tick);
    }
    draw();
    frame = requestAnimationFrame(tick);
    host.current?.addEventListener('pointermove', move);
    const observer = new ResizeObserver(draw);
    observer.observe(host.current!);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      host.current?.removeEventListener('pointermove', move);
    };
  }, [host]);
  return <div className="stars" ref={root} aria-hidden="true"><canvas /><canvas /><canvas /></div>;
}

function LogoRow() {
  const validRewinds = allRewinds.filter(r => r.url !== '#' && r.logo);
  return (
    <div className="logo-row" aria-label="Featured rewinds">
      {validRewinds.slice(0, 8).map((r) => (
        <a
          key={r.id}
          href={r.url}
          target="_blank"
          rel="noopener noreferrer"
          className="logo-item"
          aria-label={r.name}
        >
          <img src={r.logo} alt="" loading="lazy" />
        </a>
      ))}
    </div>
  );
}

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setSearchParams({ q: query.trim() });
    } else {
      setSearchParams({});
    }
  };

  const words = 'Every Rewind 2026, in one place.'.split(' ');
  let letterIndex = 0;

  return (
    <main>
      <section className="hero" ref={heroRef} aria-label="All Rewinds hero">
        <Starfield host={heroRef} />
        <div className="container">
          <div className="hero-grid">
            <div className="content">
              <h1 aria-label="Every Rewind 2026, in one place">
                {words.map((word, i) => (
                  <span key={i} className="word" aria-hidden="true">
                    {[...word].map((letter, j) => (
                      <span className="letter" key={j} style={{ animationDelay: `${0.7 + letterIndex++ * 0.04}s` }}>
                        {letter}
                      </span>
                    ))}
                  </span>
                ))}
              </h1>
              <p className="description">
                Find your year in review from the tools you use. Tick them off as you go.
              </p>
              <form onSubmit={handleSearch} className="hero-search">
                <label htmlFor="hero-search" className="sr-only">Search rewinds</label>
                <input
                  id="hero-search"
                  type="search"
                  placeholder="Search rewinds…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  autoComplete="off"
                />
                <button type="submit" className="search-submit" aria-label="Search">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="11" cy="11" r="8" />
                    <path d="M21 21l-4.35-4.35" />
                  </svg>
                </button>
              </form>
              <div className="compliance">
                <svg viewBox="0 0 10 11" fill="none" aria-hidden="true">
                  <path d="M2.4 5V3a2.5 2.5 0 0 1 5 0v2M1.4 5h7a1 1 0 0 1 1 1v3.5a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="0.85" />
                </svg>
                <span>Not affiliated with the companies listed.</span>
              </div>
              <div className="hero-ctas">
                <Link to="/c/dev-tools" className="cta primary">
                  <span>Explore Rewinds</span>
                  <i aria-hidden="true" />
                </Link>
                <Link to="/submit" className="cta secondary">
                  Submit a Rewind
                </Link>
              </div>
            </div>
            <div className="art">
              <LogoRow />
            </div>
          </div>
          <div className="proof">
            <div className="rating">
              <span aria-label="Community driven">✦ Community driven · Open source · No tracking</span>
            </div>
            <div className="companies">
              <p>{allRewinds.length}+<br/>Rewinds listed</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
