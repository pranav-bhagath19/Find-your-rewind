import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';
import { config } from '../../config';
import { CATEGORIES, type Category } from '../../types';
import { CATEGORY_COLOR_VAR } from '../../lib/categoryColors';
import { ACCENT_PRESETS, useThemePreset } from '../../contexts/ThemePresetContext';

const CATEGORY_ENTRIES = Object.entries(CATEGORIES) as [Category, string][];

export function Nav() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [browseOpen, setBrowseOpen] = useState(false);
  const { accent, setAccent, fxEnabled, toggleFx } = useThemePreset();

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
          {/* Left: Square outlined logo mark with RGB dead-pixel trio + ALL REWINDS */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0 focus-visible:outline-accent"
            aria-label="All Rewinds Home"
          >
            <span
              className="w-7 h-7 border border-line-strong bg-ink flex items-center justify-center gap-[2px]"
              aria-hidden="true"
            >
              <span className="w-1 h-1 bg-px-red" />
              <span className="w-1 h-1 bg-px-green" />
              <span className="w-1 h-1 bg-px-blue" />
            </span>
            <span
              className="text-base sm:text-lg font-bold tracking-tight text-fg uppercase"
              style={{ fontFamily: 'var(--font-pixel)' }}
            >
              ALL REWINDS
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
                className={`inline-flex items-center gap-1 py-1.5 border-b-2 transition-colors ${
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
                      className="px-2.5 py-2 text-xs text-fg hover:bg-raised hover:text-accent transition-colors flex items-center justify-between"
                    >
                      <span>ALL SYSTEMS</span>
                      <span className="text-muted">00</span>
                    </Link>
                    <div className="border-t border-line my-1" />
                    {CATEGORY_ENTRIES.map(([key, label], idx) => (
                      <Link
                        key={key}
                        to={`/c/${key}`}
                        className="px-2.5 py-1.5 text-xs text-fg hover:bg-raised hover:text-accent transition-colors flex items-center justify-between"
                      >
                        <span className="inline-flex items-center gap-2">
                          <span
                            className="w-2 h-2 inline-block"
                            style={{ backgroundColor: CATEGORY_COLOR_VAR[key] }}
                            aria-hidden="true"
                          />
                          {label.toUpperCase()}
                        </span>
                        <span className="text-muted">0{idx + 1}</span>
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

          {/* Right: 4 Accent swatches + FX toggle + GitHub */}
          <div className="hidden md:flex items-center gap-3">
            {/* Palette dots */}
            <div
              className="flex items-center gap-1.5 px-2 py-1 border border-line bg-surface"
              role="group"
              aria-label="Accent color preset"
            >
              {ACCENT_PRESETS.map((preset) => {
                const active = accent === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setAccent(preset.id)}
                    aria-label={`Set accent color to ${preset.label}`}
                    aria-pressed={active}
                    className={`w-3.5 h-3.5 transition-transform ${
                      active ? 'ring-1 ring-fg ring-offset-2 ring-offset-ink scale-110' : 'opacity-70 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: preset.hex }}
                  />
                );
              })}
            </div>

            {/* FX toggle */}
            <button
              type="button"
              onClick={toggleFx}
              aria-pressed={fxEnabled}
              aria-label={`Toggle visual effects (currently ${fxEnabled ? 'on' : 'off'})`}
              className={`px-2 py-1 border text-[11px] uppercase tracking-wider transition-colors ${
                fxEnabled
                  ? 'border-accent text-accent bg-accent-soft'
                  : 'border-line text-muted bg-surface hover:text-fg'
              }`}
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              FX:{fxEnabled ? 'ON' : 'OFF'}
            </button>

            <a
              href={config.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub repository (opens in new tab)"
              className="btn-poster inline-flex items-center gap-1.5 px-3 py-1.5 border border-line-strong bg-surface text-xs text-fg hover:border-accent hover:text-accent uppercase tracking-wider"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              GITHUB
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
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

          <div className="mt-8 pt-4 border-t border-line flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {ACCENT_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setAccent(preset.id)}
                  aria-label={`Set accent ${preset.label}`}
                  className={`w-5 h-5 ${accent === preset.id ? 'ring-2 ring-fg ring-offset-2 ring-offset-ink' : ''}`}
                  style={{ backgroundColor: preset.hex }}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={toggleFx}
              className="px-3 py-1.5 border border-line text-xs text-fg"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              FX:{fxEnabled ? 'ON' : 'OFF'}
            </button>

            <a
              href={config.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 border border-line-strong text-xs text-accent"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              GITHUB ↗
            </a>
          </div>
        </div>
      )}
    </>
  );
}
