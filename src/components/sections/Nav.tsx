import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Star, X } from 'lucide-react';
import { config } from '../../config';
import { CATEGORIES, type Category } from '../../types';

const CATEGORY_LIST = Object.entries(CATEGORIES) as [Category, string][];

export function Nav() {
  const { pathname } = useLocation();
  const [browseOpen, setBrowseOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setBrowseOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-bg/80 backdrop-blur-md">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <Link to="/" className="inline-flex items-center gap-2.5 text-fg font-semibold tracking-tight">
            <span className="flex items-center justify-center w-7 h-7 rounded-[7px] bg-accent text-accent-text">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                <path d="M3 3v5h5" />
              </svg>
            </span>
            <span className="text-[15px]">All Rewinds</span>
          </Link>

          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                aria-expanded={browseOpen}
                aria-haspopup="menu"
                onClick={() => setBrowseOpen((v) => !v)}
                className="inline-flex items-center gap-1 rounded-button px-3 py-1.5 text-sm text-secondary hover:text-fg hover:bg-surface transition duration-150"
              >
                Browse
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${browseOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>

              {browseOpen && (
                <div
                  role="menu"
                  className="absolute left-0 mt-2 w-52 rounded-card border border-border bg-surface-raised p-1.5 shadow-xl"
                >
                  <Link
                    role="menuitem"
                    to="/"
                    onClick={() => setBrowseOpen(false)}
                    className="block rounded-button px-3 py-2 text-sm text-fg hover:bg-surface transition"
                  >
                    All categories
                  </Link>
                  <div className="my-1 border-t border-border" />
                  {CATEGORY_LIST.map(([cat, label]) => (
                    <Link
                      key={cat}
                      role="menuitem"
                      to={`/c/${cat}`}
                      onClick={() => setBrowseOpen(false)}
                      className="block rounded-button px-3 py-1.5 text-sm text-secondary hover:text-fg hover:bg-surface transition"
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/submit"
              className={`rounded-button px-3 py-1.5 text-sm transition duration-150 ${
                pathname === '/submit' ? 'text-fg bg-surface' : 'text-secondary hover:text-fg hover:bg-surface'
              }`}
            >
              Submit
            </Link>
            <Link
              to="/about"
              className={`rounded-button px-3 py-1.5 text-sm transition duration-150 ${
                pathname === '/about' ? 'text-fg bg-surface' : 'text-secondary hover:text-fg hover:bg-surface'
              }`}
            >
              About
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={config.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Star on GitHub (opens in new tab)"
              className="hidden md:inline-flex items-center gap-1.5 rounded-button border border-border bg-surface px-3 py-1.5 text-xs font-medium text-fg hover:border-border-hover hover:bg-surface-raised transition duration-150"
            >
              <Star className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-button border border-border bg-surface text-fg hover:border-border-hover transition"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-bg flex flex-col p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between pb-4 border-b border-border">
            <Link to="/" onClick={() => setMobileOpen(false)} className="font-semibold text-fg">
              All Rewinds
            </Link>
            <button
              type="button"
              autoFocus
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center w-9 h-9 rounded-button border border-border bg-surface text-fg"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <nav className="mt-6 flex-1 overflow-y-auto space-y-6" aria-label="Mobile links">
            <div className="space-y-1">
              <div className="px-2 pb-1 text-[11px] uppercase tracking-wider text-muted" style={{ fontFamily: 'var(--font-mono)' }}>
                Browse
              </div>
              <Link to="/" onClick={() => setMobileOpen(false)} className="block rounded-button px-3 py-2 text-base text-fg hover:bg-surface">
                All Rewinds
              </Link>
              {CATEGORY_LIST.map(([cat, label]) => (
                <Link
                  key={cat}
                  to={`/c/${cat}`}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-button px-3 py-2 text-base text-secondary hover:text-fg hover:bg-surface"
                >
                  {label}
                </Link>
              ))}
            </div>

            <div className="space-y-1 pt-4 border-t border-border">
              <div className="px-2 pb-1 text-[11px] uppercase tracking-wider text-muted" style={{ fontFamily: 'var(--font-mono)' }}>
                Project
              </div>
              <Link to="/submit" onClick={() => setMobileOpen(false)} className="block rounded-button px-3 py-2 text-base text-fg hover:bg-surface">
                Submit a Rewind
              </Link>
              <Link to="/about" onClick={() => setMobileOpen(false)} className="block rounded-button px-3 py-2 text-base text-fg hover:bg-surface">
                About
              </Link>
              <a
                href={config.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-button px-3 py-2 text-base text-fg hover:bg-surface"
              >
                <Star className="w-4 h-4 text-accent" aria-hidden="true" />
                GitHub (opens in new tab)
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
