import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import rewinds from '../../data/rewinds.json';
import { CATEGORIES, type Rewind } from '../../types';
import { Logo } from '../Logo';
import '../../sections/machine-data-platform-hero/style.css';

const allRewinds = rewinds as Rewind[];

function Flares() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const start = performance.now();

    function draw(now: number) {
      if (!c || !ctx) return;
      const w = c.clientWidth;
      c.width = w;
      c.height = 670;
      ctx.clearRect(0, 0, w, 670);
      const offset = (w - 853) / 2;
      const t = reduced ? 10 : (now - start) / 1000;
      const intro = 1 - Math.pow(1 - Math.min(1, Math.max(0, (t - 0.25) / 3.2)), 3);
      const lines: [number, number, number, number][] = [
        [383.71, 373.71, 387.5, 1],
        [470.53, 197.53, 278.6, 0.7],
        [468.03, 364.03, 270.8, 0.62],
        [249.53, 330.53, 352.1, 0.47],
        [468.21, 456.21, 270.8, 0.06],
        [315.71, 177.71, 247.5, 0.05],
      ];
      ctx.save();
      ctx.translate(offset, 0);
      for (const [x, y, len, a] of lines) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(-Math.PI / 4);
        const l = len * (0.18 + 0.82 * intro);
        const g = ctx.createLinearGradient(-l, 0, l, 0);
        g.addColorStop(0, '#090909');
        g.addColorStop(0.2, '#432000');
        g.addColorStop(0.48, '#d57813');
        g.addColorStop(0.54, a === 1 ? '#fff7e7' : '#af6100');
        g.addColorStop(0.8, '#542300');
        g.addColorStop(1, '#090909');
        ctx.globalAlpha = a * intro * (0.93 + 0.07 * Math.sin(t * 0.55));
        ctx.strokeStyle = g;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(-l, 0);
        ctx.lineTo(l, 0);
        ctx.stroke();
        const pos = Math.sin(t * 0.25) * l * 0.8;
        const glow = ctx.createRadialGradient(pos, 0, 0, pos, 0, 60);
        glow.addColorStop(0, '#f8b65408');
        glow.addColorStop(1, '#d5781300');
        ctx.fillStyle = glow;
        ctx.fillRect(pos - 60, -60, 120, 120);
        ctx.restore();
      }
      ctx.restore();
      ctx.globalCompositeOperation = 'destination-in';
      const mask = ctx.createRadialGradient(offset + 400, 358, 119, offset + 400, 358, 340);
      mask.addColorStop(0, '#000');
      mask.addColorStop(1, 'transparent');
      ctx.fillStyle = mask;
      ctx.fillRect(0, 0, w, 670);
      ctx.globalCompositeOperation = 'source-over';
      if (!reduced) raf = requestAnimationFrame(draw);
    }

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return <canvas ref={ref} className="flares" aria-hidden="true" />;
}

export function Hero() {
  const scrollToFinder = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById('finder')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="machine-data-platform-hero-root">
      <section className="hero" aria-label="All Rewinds 2026">
        <div className="section">
          <div className="intro">
            <h1>Every Rewind 2026, in one place.</h1>
            <p>Find your year in review from the tools you use. Tick them off as you go.</p>
            <div className="actions">
              <a className="primary" href="#finder" onClick={scrollToFinder}>
                Explore Rewinds <span aria-hidden="true">→</span>
              </a>
              <Link to="/submit">Submit a Rewind</Link>
            </div>
          </div>

          <div className="visual">
            <Flares />
            <div className="demo">
              <div className="frame" style={{ width: '100%' }}>
                <div className="product" style={{ padding: '20px' }}>
                  <div
                    className="tabs"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingBottom: '14px',
                      marginBottom: '16px',
                      borderBottom: '1px solid var(--color-border-subtle)',
                    }}
                  >
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--color-muted)' }}>
                      ALL_REWINDS // 2026_DIRECTORY
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--color-badge-text)' }}>
                      {allRewinds.length} LISTED
                    </span>
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                      gap: '12px',
                    }}
                  >
                    {allRewinds.map((item) => (
                      <div
                        key={item.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          padding: '12px 14px',
                          borderRadius: '8px',
                          border: '1px solid var(--color-border)',
                          background: 'var(--color-card-bg)',
                        }}
                      >
                        <Logo url={item.url} name={item.name} size={32} />
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <div
                            style={{
                              fontSize: '13px',
                              fontWeight: 500,
                              color: 'var(--color-fg)',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }}
                          >
                            {item.name}
                          </div>
                          <div
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '11px',
                              color: 'var(--color-muted)',
                            }}
                          >
                            {CATEGORIES[item.category]}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
