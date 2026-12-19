import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { config } from '../../config';
import { CATEGORIES, type Category } from '../../types';
import { useTheme } from '../../contexts/ThemeContext';
import '../../sections/navigation/style.css';

const CATEGORY_LIST = Object.entries(CATEGORIES) as [Category, string][];

const CATEGORY_DESCS: Record<Category, string> = {
  'dev-tools': 'IDEs, repos, cloud & developer platforms',
  ai: 'AI assistants, models & creative tools',
  learning: 'Courses, languages & reading apps',
  finance: 'Banking, investing & budgeting apps',
  media: 'Music, podcasts, video & gaming',
  other: 'Productivity, fitness & everything else',
};

function BrandLogo({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" className="logo" aria-label="All Rewinds home" onClick={onClick} style={{ width: 'auto', gap: '8px' }}>
      <svg width="24" height="24" viewBox="0 0 32 32" aria-hidden="true" style={{ width: 24, height: 24 }}>
        <rect width="32" height="32" rx="7" fill="var(--color-accent)" />
        <path
          d="M16 8a8 8 0 1 0 7.45 10.9M16 8l-3 3m3-3 3 3"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span style={{ fontWeight: 600, fontSize: '15px', letterSpacing: '-0.02em' }}>All Rewinds</span>
    </Link>
  );
}

export function Nav() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [sub, setSub] = useState<string | null>(null);
  const [center, setCenter] = useState(420);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const openTimer = useRef<number | undefined>(undefined);
  const headerRef = useRef<HTMLElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);

  const cancel = () => {
    window.clearTimeout(timer.current);
    window.clearTimeout(openTimer.current);
  };

  const openDropdown = () => {
    cancel();
    if (triggerRef.current) {
      const r = triggerRef.current.getBoundingClientRect();
      setCenter(r.x + r.width / 2);
    }
    setOpen(true);
  };

  const closeDropdown = () => {
    window.clearTimeout(openTimer.current);
    timer.current = window.setTimeout(() => setOpen(false), 160);
  };

  useEffect(() => {
    setOpen(false);
    setMobile(false);
    setSub(null);
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setMobile(false);
        setSub(null);
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node) && !popupRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
    };
  }, []);

  useEffect(() => {
    if (!mobile) return;
    const prior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const trap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const nodes = [...document.querySelectorAll<HTMLElement>('.mobile-dialog a, .mobile-dialog button')];
      const i = nodes.indexOf(document.activeElement as HTMLElement);
      if ((e.shiftKey && i <= 0) || (!e.shiftKey && i === nodes.length - 1)) {
        e.preventDefault();
        nodes[e.shiftKey ? nodes.length - 1 : 0]?.focus();
      }
    };
    window.addEventListener('keydown', trap);
    return () => {
      document.body.style.overflow = prior;
      window.removeEventListener('keydown', trap);
    };
  }, [mobile]);

  const dropdownWidth = 524;
  const dropdownLeft =
    typeof window !== 'undefined'
      ? Math.max(8, Math.min(center - dropdownWidth / 2, window.innerWidth - dropdownWidth - 8))
      : 200;

  return (
    <div className="navigation-root">
      <header ref={headerRef} className="site-header">
        <div className="header-inner">
          <BrandLogo />
          <nav aria-label="Main navigation" className="desktop-nav" onMouseLeave={closeDropdown}>
            <ul>
              <li>
                <Link to="/" onMouseEnter={() => { cancel(); setOpen(false); }}>
                  Home
                </Link>
              </li>
              <li>
                <button
                  ref={triggerRef}
                  type="button"
                  aria-expanded={open}
                  aria-controls="nav-dropdown"
                  className={open ? 'active' : ''}
                  onMouseEnter={() => {
                    cancel();
                    openTimer.current = window.setTimeout(openDropdown, 80);
                  }}
                  onClick={() => (open ? setOpen(false) : openDropdown())}
                >
                  Categories
                </button>
              </li>
              <li>
                <Link to="/submit" onMouseEnter={() => { cancel(); setOpen(false); }}>
                  Submit
                </Link>
              </li>
              <li>
                <Link to="/about" onMouseEnter={() => { cancel(); setOpen(false); }}>
                  About
                </Link>
              </li>
              <li>
                <a
                  href={config.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => { cancel(); setOpen(false); }}
                >
                  GitHub
                </a>
              </li>
            </ul>
          </nav>

          <div className="header-actions">
            <div className="actions">
              <button
                type="button"
                className="signin"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                style={{ padding: '4px 8px', height: 28, borderRadius: 6, display: 'inline-flex', alignItems: 'center' }}
              >
                {theme === 'dark' ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
              </button>
              <Link to="/submit" className="start">
                Submit Rewind
                <span className="arrow" aria-hidden="true">
                  <span>→</span>
                  <span>→</span>
                </span>
              </Link>
            </div>

            <button
              type="button"
              className="mobile-toggle"
              aria-label="Open menu"
              aria-expanded={mobile}
              onClick={() => {
                setMobile(true);
                setSub(null);
              }}
            >
              <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                {[6, 12, 18, 24].map((y) => (
                  <g key={y}>
                    <path d={`M4 ${y}H22V${y + 2}H4z`} />
                    <path d={`M26 ${y}H28V${y + 2}H26z`} />
                  </g>
                ))}
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div
        ref={popupRef}
        id="nav-dropdown"
        className={`dropdown ${open ? 'is-open' : ''}`}
        style={{ left: dropdownLeft, width: dropdownWidth, height: 244 }}
        onMouseEnter={cancel}
        onMouseLeave={closeDropdown}
        aria-hidden={!open}
        inert={!open ? true : undefined}
      >
        <div className="dropdown-content" style={{ width: dropdownWidth - 8 }}>
          <div className="item-grid">
            {CATEGORY_LIST.map(([cat, label]) => (
              <Link
                key={cat}
                to={`/c/${cat}`}
                className="menu-item"
                onClick={() => setOpen(false)}
              >
                <span className="icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <path d="M4 7h16M4 12h10M4 17h7" strokeLinecap="round" />
                  </svg>
                </span>
                <span className="item-copy">
                  <span className="item-title">{label}</span>
                  <span className="item-desc">{CATEGORY_DESCS[cat]}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {mobile && (
        <div className="mobile-dialog" role="dialog" aria-modal="true" aria-label="Site menu">
          <div className="mobile-head">
            <BrandLogo onClick={() => setMobile(false)} />
            <button type="button" autoFocus aria-label="Close menu" onClick={() => setMobile(false)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="mobile-body">
            {sub ? (
              <>
                <button type="button" aria-label="Back" className="back" onClick={() => setSub(null)}>
                  ‹ <span>Back</span>
                </button>
                <h2>Categories</h2>
                <div className="mobile-items">
                  {CATEGORY_LIST.map(([cat, label]) => (
                    <Link key={cat} to={`/c/${cat}`} className="menu-item" onClick={() => setMobile(false)}>
                      <span className="item-copy">
                        <span className="item-title">{label}</span>
                        <span className="item-desc">{CATEGORY_DESCS[cat]}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </>
            ) : (
              <nav aria-label="Mobile navigation">
                <Link to="/" onClick={() => setMobile(false)}>Home</Link>
                <button type="button" onClick={() => setSub('categories')}>
                  Categories
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
                <Link to="/submit" onClick={() => setMobile(false)}>Submit</Link>
                <Link to="/about" onClick={() => setMobile(false)}>About</Link>
                <a href={config.githubUrl} target="_blank" rel="noopener noreferrer" onClick={() => setMobile(false)}>
                  GitHub (opens in new tab)
                </a>
              </nav>
            )}
          </div>
          <div className="mobile-footer">
            <div className="actions">
              <button
                type="button"
                className="signin"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              >
                {theme === 'dark' ? 'Light mode' : 'Dark mode'}
              </button>
              <Link to="/submit" className="start" onClick={() => setMobile(false)}>
                Submit Rewind
                <span className="arrow" aria-hidden="true">
                  <span>→</span>
                  <span>→</span>
                </span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
