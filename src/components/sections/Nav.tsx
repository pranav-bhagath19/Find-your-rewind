import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

function GithubMark({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}
import { config } from '../../config';
import { CATEGORIES, type Category } from '../../types';
import { CATEGORY_COLOR_VAR } from '../../lib/categoryColors';

const CATEGORY_ENTRIES = Object.entries(CATEGORIES) as [Category, string][];

export function Nav() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [browseOpen, setBrowseOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setBrowseOpen(false);
  }, [location.pathname, location.hash]);

  const isBrowseActive = location.pathname === '/' || location.pathname.startsWith('/c/');
  const isSubmitActive = location.pathname === '/submit';
  const isAboutActive = location.pathname === '/about';

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-colors duration-150 border-b border-line ${
          scrolled ? 'bg-bg' : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          {/* Left: Square outlined logo mark + ALL REWINDS */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0 focus-visible:outline-accent"
            aria-label="Find Your Rewind Home"
          >
            <span
              className="w-7 h-7 border border-line-strong bg-ink flex items-center justify-center text-accent"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                <path d="M11 6L4 12L11 18V6Z" />
                <path d="M20 6L13 12L20 18V6Z" fill="#EDE6D3" />
              </svg>
            </span>
            <span
              className="text-base sm:text-lg font-bold tracking-tight text-fg uppercase"
              style={{ fontFamily: 'var(--font-pixel)' }}
            >
              FIND YOUR REWIND
            </span>
          </Link>

          {/* Center: Mono caps navigation */}
          <nav
            className="hidden md:flex items-center gap-6 text-xs uppercase tracking-widest"
            style={{ fontFamily: 'var(--font-mono)' }}
            aria-label="Primary navigation"
          >
            <div
              className="relative"
              onMouseEnter={() => setBrowseOpen(true)}
              onMouseLeave={() => setBrowseOpen(false)}
            >
              <button
                type="button"
                onClick={() => setBrowseOpen((v) => !v)}
                aria-expanded={browseOpen}
                className={`inline-flex items-center gap-1 py-1.5 border-b-2 transition-colors cursor-pointer ${
                  isBrowseActive
                    ? 'border-accent text-fg'
                    : 'border-transparent text-muted hover:text-fg'
                }`}
              >
                BROWSE
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              {browseOpen && (
                <div className="absolute left-0 top-full pt-1 w-56 z-50">
                  <div className="panel bg-surface p-2 flex flex-col gap-0.5">
                    <Link
                      to="/#rewinds"
                      className="px-2.5 py-2 text-xs text-fg hover:bg-raised hover:text-accent transition-colors"
                    >
                      ALL CATEGORIES
                    </Link>
                    <div className="border-t border-line my-1" />
                    {CATEGORY_ENTRIES.map(([key, label]) => (
                      <Link
                        key={key}
                        to={`/c/${key}`}
                        className="px-2.5 py-1.5 text-xs text-fg hover:bg-raised hover:text-accent transition-colors flex items-center gap-2"
                      >
                        <span
                          className="w-2 h-2 inline-block"
                          style={{ backgroundColor: CATEGORY_COLOR_VAR[key] }}
                          aria-hidden="true"
                        />
                        {label.toUpperCase()}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/submit"
              className={`py-1.5 border-b-2 transition-colors ${
                isSubmitActive
                  ? 'border-accent text-fg'
                  : 'border-transparent text-muted hover:text-fg'
              }`}
            >
              SUBMIT
            </Link>

            <Link
              to="/about"
              className={`py-1.5 border-b-2 transition-colors ${
                isAboutActive
                  ? 'border-accent text-fg'
                  : 'border-transparent text-muted hover:text-fg'
              }`}
            >
              ABOUT
            </Link>
          </nav>

          {/* Right: Plain GitHub nav link */}
          <div className="hidden md:flex items-center">
            <a
              href={config.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub repository (opens in new tab)"
              className="inline-flex items-center gap-1.5 py-1.5 border-b-2 border-transparent text-xs text-muted hover:text-fg uppercase tracking-widest transition-colors"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <GithubMark className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden p-2 border border-line bg-surface text-fg hover:border-accent"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Full-screen Poster Index Menu */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-ink flex flex-col justify-between p-6 md:hidden overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-line">
              <span
                className="text-sm font-bold text-accent uppercase tracking-widest"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                INDEX /// MENU
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-2 border border-line text-fg hover:border-accent"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 flex flex-col divide-y divide-line" style={{ fontFamily: 'var(--font-mono)' }}>
              <Link to="/" onClick={() => setMobileOpen(false)} className="py-4 text-lg text-fg flex justify-between">
                <span>01 / HOME</span>
                <span className="text-accent">▸</span>
              </Link>
              <Link to="/submit" onClick={() => setMobileOpen(false)} className="py-4 text-lg text-fg flex justify-between">
                <span>02 / SUBMIT REWIND</span>
                <span className="text-accent">▸</span>
              </Link>
              <Link to="/about" onClick={() => setMobileOpen(false)} className="py-4 text-lg text-fg flex justify-between">
                <span>03 / ABOUT</span>
                <span className="text-accent">▸</span>
              </Link>
            </div>

            <div className="mt-6 pt-4 border-t border-line">
              <div className="text-xs text-muted uppercase tracking-widest mb-3" style={{ fontFamily: 'var(--font-mono)' }}>
                CATEGORIES
              </div>
              <div className="grid grid-cols-2 gap-2" style={{ fontFamily: 'var(--font-mono)' }}>
                {CATEGORY_ENTRIES.map(([key, label]) => (
                  <Link
                    key={key}
                    to={`/c/${key}`}
                    onClick={() => setMobileOpen(false)}
                    className="panel px-3 py-2 text-xs text-fg flex items-center gap-2"
                  >
                    <span className="w-2 h-2" style={{ backgroundColor: CATEGORY_COLOR_VAR[key] }} />
                    {label.toUpperCase()}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-line flex items-center justify-end">
            <a
              href={config.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1.5 border border-line-strong text-xs text-fg"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <GithubMark className="w-3.5 h-3.5" />
              GitHub
            </a>
          </div>
        </div>
      )}
    </>
  );
}
