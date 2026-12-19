import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { config } from '../../config';
import { CATEGORIES, type Category } from '../../types';
import { useArcade } from '../../contexts/ArcadeContext';

const CATEGORY_LIST = Object.entries(CATEGORIES) as [Category, string][];

function PixelRewindMark() {
  return (
    <svg width="24" height="24" viewBox="0 0 8 8" className="shrink-0" style={{ imageRendering: 'pixelated' }} aria-hidden="true">
      <rect width="8" height="8" fill="#FF4D8D" />
      <path d="M2 2h4v1H2zM1 3h2v2H1zM2 5h4v1H2zM5 3h2v2H5z" fill="#0B0B14" />
    </svg>
  );
}

function PixelStar() {
  return (
    <svg width="14" height="14" viewBox="0 0 8 8" style={{ imageRendering: 'pixelated' }} aria-hidden="true">
      <path d="M3 0h2v2h3v2H6v3H5V5H3v2H2V4H0V2h3V0z" fill="#FACC15" />
    </svg>
  );
}

export function Nav() {
  const { pathname } = useLocation();
  const { soundOn, toggleSound, crtOn, toggleCrt } = useArcade();
  const [browseOpen, setBrowseOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setBrowseOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBrowseOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-panel border-b-4 border-border-bright">
        <div className="max-w-[1200px] mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="inline-flex items-center gap-3">
            <PixelRewindMark />
            <span
              className="text-xs sm:text-sm text-fg"
              style={{ fontFamily: 'var(--font-pixel)' }}
            >
              ALL REWINDS
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-2">
            <div className="relative">
              <button
                type="button"
                aria-expanded={browseOpen}
                aria-haspopup="menu"
                onClick={() => setBrowseOpen((v) => !v)}
                className="px-3 py-1.5 text-xs uppercase border-2 border-transparent hover:border-border-bright text-secondary hover:text-fg"
                style={{ fontFamily: 'var(--font-label)' }}
              >
                Browse ▾
              </button>

              {browseOpen && (
                <div
                  role="menu"
                  className="absolute left-0 mt-2 w-52 bg-panel-raised border-4 border-border-bright p-2 pixel-shadow"
                >
                  <Link
                    role="menuitem"
                    to="/"
                    onClick={() => setBrowseOpen(false)}
                    className="block px-3 py-2 text-xs text-fg hover:bg-magenta hover:text-bg"
                    style={{ fontFamily: 'var(--font-label)' }}
                  >
                    ALL CATEGORIES
                  </Link>
                  <div className="my-1 border-t-2 border-border" />
                  {CATEGORY_LIST.map(([cat, label]) => (
                    <Link
                      key={cat}
                      role="menuitem"
                      to={`/c/${cat}`}
                      onClick={() => setBrowseOpen(false)}
                      className="block px-3 py-1.5 text-xs text-secondary hover:bg-cyan hover:text-bg"
                      style={{ fontFamily: 'var(--font-label)' }}
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/submit"
              className={`px-3 py-1.5 text-xs uppercase border-2 ${
                pathname === '/submit'
                  ? 'border-border-bright bg-panel-raised text-fg'
                  : 'border-transparent text-secondary hover:border-border-bright hover:text-fg'
              }`}
              style={{ fontFamily: 'var(--font-label)' }}
            >
              Submit
            </Link>

            <Link
              to="/about"
              className={`px-3 py-1.5 text-xs uppercase border-2 ${
                pathname === '/about'
                  ? 'border-border-bright bg-panel-raised text-fg'
                  : 'border-transparent text-secondary hover:border-border-bright hover:text-fg'
              }`}
              style={{ fontFamily: 'var(--font-label)' }}
            >
              About
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundOn}
              className="hidden sm:inline-flex items-center px-2.5 py-1.5 text-[10px] uppercase border-2 border-border bg-bg text-secondary hover:text-fg hover:border-border-bright"
              style={{ fontFamily: 'var(--font-label)' }}
            >
              SOUND: {soundOn ? 'ON' : 'OFF'}
            </button>

            <button
              type="button"
              onClick={toggleCrt}
              aria-pressed={crtOn}
              className="hidden md:inline-flex items-center px-2.5 py-1.5 text-[10px] uppercase border-2 border-border bg-bg text-secondary hover:text-fg hover:border-border-bright"
              style={{ fontFamily: 'var(--font-label)' }}
            >
              CRT: {crtOn ? 'ON' : 'OFF'}
            </button>

            <a
              href={config.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Star on GitHub (opens in new tab)"
              className="hidden lg:inline-flex items-center gap-2 pixel-btn px-3 py-1.5 bg-panel-raised border-2 border-border-bright text-xs text-fg"
              style={{ fontFamily: 'var(--font-label)' }}
            >
              <PixelStar />
              <span>GITHUB</span>
            </a>

            <button
              type="button"
              aria-label="Open pause menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 border-2 border-border-bright bg-panel-raised text-fg pixel-btn"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-bg flex flex-col p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Game pause menu"
        >
          <div className="flex items-center justify-between pb-4 border-b-4 border-border-bright">
            <span className="text-sm text-yellow" style={{ fontFamily: 'var(--font-pixel)' }}>
              PAUSE MENU
            </span>
            <button
              type="button"
              autoFocus
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center w-10 h-10 border-2 border-border-bright bg-panel-raised text-fg"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="mt-6 flex-1 overflow-y-auto space-y-6" aria-label="Pause menu links">
            <div className="space-y-2">
              <div className="text-xs text-cyan uppercase" style={{ fontFamily: 'var(--font-label)' }}>
                BROWSE
              </div>
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 border-2 border-border bg-panel text-sm text-fg"
                style={{ fontFamily: 'var(--font-label)' }}
              >
                ALL REWINDS
              </Link>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORY_LIST.map(([cat, label]) => (
                  <Link
                    key={cat}
                    to={`/c/${cat}`}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2 border-2 border-border bg-panel text-xs text-secondary hover:text-fg"
                    style={{ fontFamily: 'var(--font-label)' }}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t-2 border-border">
              <Link
                to="/submit"
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 border-2 border-magenta bg-panel text-sm text-fg"
                style={{ fontFamily: 'var(--font-label)' }}
              >
                SUBMIT A REWIND
              </Link>
              <Link
                to="/about"
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 border-2 border-border bg-panel text-sm text-fg"
                style={{ fontFamily: 'var(--font-label)' }}
              >
                ABOUT
              </Link>
              <a
                href={config.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-2 border-2 border-border bg-panel text-sm text-fg"
                style={{ fontFamily: 'var(--font-label)' }}
              >
                <PixelStar />
                <span>GITHUB (NEW TAB)</span>
              </a>
            </div>

            <div className="flex gap-2 pt-4 border-t-2 border-border">
              <button
                type="button"
                onClick={toggleSound}
                className="flex-1 py-2 border-2 border-border bg-panel text-xs text-fg"
                style={{ fontFamily: 'var(--font-label)' }}
              >
                SOUND: {soundOn ? 'ON' : 'OFF'}
              </button>
              <button
                type="button"
                onClick={toggleCrt}
                className="flex-1 py-2 border-2 border-border bg-panel text-xs text-fg"
                style={{ fontFamily: 'var(--font-label)' }}
              >
                CRT: {crtOn ? 'ON' : 'OFF'}
              </button>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
