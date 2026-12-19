import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { config } from '../../config';

const CATEGORIES = ['dev-tools', 'ai', 'learning', 'finance', 'media', 'other'] as const;

function Chevron() {
  return (
    <svg className="chevron" viewBox="0 0 9 5" aria-hidden="true">
      <path d="M.75.75 4.195 4.195 7.64.75" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconPair({ images, small = false }: { images: string[]; small?: boolean }) {
  return (
    <span className={`icon-pair ${small ? 'small' : ''}`} aria-hidden="true">
      {images.map((src, i) => (
        <img key={i} src={src} alt="" className={i ? 'hover-icon' : ''} />
      ))}
    </span>
  );
}

export function Nav() {
  const [banner, setBanner] = useState(true);
  const [open, setOpen] = useState<number | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [demo, setDemo] = useState(false);
  const delay = useRef<number | undefined>(undefined);
  const closeDelay = useRef<number | undefined>(undefined);
  const navRef = useRef<HTMLElement>(null);
  const triggersRef = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    function resize() {
      setMobile(window.innerWidth <= 991);
      hide();
      setMobileMenu(false);
    }
    function key(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        if (demo) setDemo(false);
        else if (open !== null) {
          setOpen(null);
          triggersRef.current[open]?.focus();
        } else setMobileMenu(false);
      }
    }
    function outside(e: MouseEvent) {
      if (!navRef.current?.contains(e.target as Node)) hide();
    }
    window.addEventListener('resize', resize);
    document.addEventListener('keydown', key);
    document.addEventListener('click', outside);
    return () => {
      window.removeEventListener('resize', resize);
      document.removeEventListener('keydown', key);
      document.removeEventListener('click', outside);
    };
  }, [open, demo]);

  useEffect(() => {
    document.body.style.overflow = mobileMenu || demo ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenu, demo]);

  function hide() {
    const d = delay.current;
    const cd = closeDelay.current;
    if (d) window.clearTimeout(d);
    if (cd) window.clearTimeout(cd);
    setOpen(null);
  }

  function show(i: number) {
    const d = delay.current;
    const cd = closeDelay.current;
    if (d) window.clearTimeout(d);
    if (cd) window.clearTimeout(cd);
    delay.current = setTimeout(() => setOpen(i), open === null ? 0 : 80);
  }

  const ctas = (
    <>
      <Link to="/submit">
        <IconPair small images={['', '']} />
        Submit a Rewind
      </Link>
      <Link to="/about">
        <IconPair small images={['', '']} />
        About
      </Link>
      <a
        href={config.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <IconPair small images={['', '']} />
        GitHub
      </a>
    </>
  );

  return (
    <>
      <header id="reconstruction" className={banner ? '' : 'dismissed'} role="banner">
        <div className={`announcement ${!banner ? 'hidden' : ''}`}>
          <div className="announcement-inner">
            <svg className="announcement-logo" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
              <circle cx="16" cy="16" r="15" fill="var(--color-accent)" />
              <text x="16" y="22" text-anchor="middle" fill="var(--color-accent-text)" font-size="16" font-weight="bold">↻</text>
            </svg>
            <p>Rewind 2026 season is live. Know one we missed? <a href="/submit"><span>Submit it</span><span>→</span></a></p>
          </div>
          <button aria-label="Dismiss announcement" className="dismiss" onClick={() => { setBanner(false); hide(); }}>
            <svg width="14" height="16" viewBox="0 0 14 16" fill="none" aria-hidden="true">
              <path d="M1 1L13 15M13 1L1 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <nav ref={navRef} aria-label="Main navigation"
          onMouseEnter={() => clearTimeout(closeDelay.current)}
          onMouseLeave={() => { if (!mobile) { clearTimeout(delay.current); closeDelay.current = setTimeout(hide, 200); } }}>
          <div className="nav-bar">
            <Link to="/" className="brand" aria-label="All Rewinds home">
              <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
                <circle cx="16" cy="16" r="15" fill="var(--color-accent)" />
                <text x="16" y="22" text-anchor="middle" fill="var(--color-accent-text)" font-size="16" font-weight="bold">↻</text>
              </svg>
              <span>All Rewinds</span>
            </Link>

            <div className={`nav-menu ${mobileMenu ? 'menu-open' : ''}`} style={{ '--menu-top': banner ? '222px' : '94px' } as React.CSSProperties}>
              <div className="nav-list">
                <button
                  ref={e => { triggersRef.current[0] = e; }}
                  key="categories"
                  className={`trigger ${open === 0 ? 'active' : ''}`}
                  aria-expanded={open === 0}
                  aria-controls="panel-categories"
                  onMouseEnter={() => { if (!mobile) show(0); }}
                  onClick={() => { clearTimeout(delay.current!); setOpen(open === 0 ? null : 0); }}
                >
                  Categories <Chevron />
                  <span className="mobile-arrow">›</span>
                </button>
                <Link to="/about" onMouseEnter={() => !mobile && hide()} className="nav-link">About</Link>
              </div>

              <div className="actions">
                <Link to="/submit" onMouseEnter={() => !mobile && hide()} className="signup">Submit</Link>
                <a
                  href={config.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => !mobile && hide()}
                  className="github-link"
                  aria-label="View on GitHub (opens in new tab)"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
              </div>

              <div className="mobile-actions">
                <Link to="/submit" className="signup">Submit</Link>
                <button
                  className={`hamburger ${mobileMenu ? 'is-open' : ''}`}
                  aria-label={mobileMenu ? 'Close menu' : 'Open menu'}
                  aria-expanded={mobileMenu}
                  onClick={() => { setMobileMenu(!mobileMenu); hide(); }}
                >
                  <span /><span />
                </button>
              </div>
            </div>

            <div className={`mega ${open !== null ? 'is-open' : ''}`}>
              <section id="panel-categories" className={`menu-panel ${open === 0 ? 'active' : ''}`} aria-label="Categories" inert={open !== 0}>
                <div className="panel-mobile-header">
                  <button onClick={() => { setOpen(null); triggersRef.current[0]?.focus(); }}>‹ <span>Categories</span></button>
                  <button aria-label="Close menu" onClick={() => { setOpen(null); setMobileMenu(false); }}>×</button>
                </div>
                <div className="panel-inner">
                  <div className="columns">
                    <div className="column">
                      <div className="group">
                        <div className="group-links">
                          {CATEGORIES.map((cat) => (
                            <Link key={cat} to={`/c/${cat}`} className="panel-link">
                              <div className="link-copy">
                                <div className="link-title">{cat.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <div className="mega-footer">
                {ctas}
              </div>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
