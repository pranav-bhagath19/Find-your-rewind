import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES, type Rewind } from '../../types';
import { SearchBox } from '../SearchBox';
import { Logo } from '../Logo';
import { DitherCanvas } from '../DitherCanvas';
import { Barcode } from '../Barcode';
import { useVisited } from '../../contexts/VisitedContext';

interface HeroProps {
  rewinds: Rewind[];
  query: string;
  onQueryChange: (q: string) => void;
}

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+#';

function useScrambleOnce(target: string) {
  const [text, setText] = useState(target);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setText(target);
      return;
    }
    let frame = 0;
    const total = 12;
    const interval = setInterval(() => {
      frame++;
      if (frame >= total) {
        setText(target);
        clearInterval(interval);
        return;
      }
      const revealed = Math.floor((frame / total) * target.length);
      setText(
        target
          .split('')
          .map((ch, idx) => {
            if (ch === ' ' || ch === '.') return ch;
            if (idx < revealed) return ch;
            return SCRAMBLE_CHARS[(frame * 7 + idx * 13) % SCRAMBLE_CHARS.length];
          })
          .join(''),
      );
    }, 36);

    return () => clearInterval(interval);
  }, [target]);

  return text;
}

export function Hero({ rewinds, query, onQueryChange }: HeroProps) {
  const searchRef = useRef<HTMLInputElement>(null);
  const { visitedCount } = useVisited();
  const scrambledLine3 = useScrambleOnce('IN ONE PLACE.');

  const [deadPixelsFound] = useState<number>(() => {
    try {
      const raw = localStorage.getItem('all-rewinds-dead-pixels-poster');
      return raw ? (JSON.parse(raw) as unknown[]).length : 0;
    } catch {
      return 0;
    }
  });

  const activeCategoryCount = Object.keys(CATEGORIES).filter((cat) =>
    rewinds.some((r) => r.category === cat),
  ).length;

  const scrollToGrid = () => {
    const el = document.getElementById('rewinds');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToCard = (id: string) => {
    const el = document.getElementById(`rewind-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.focus({ preventScroll: true });
    } else {
      scrollToGrid();
    }
  };

  const handleQueryChange = (val: string) => {
    onQueryChange(val);
    if (val.trim().length === 1) {
      scrollToGrid();
    }
  };

  const tickerItems = [...rewinds, ...rewinds];

  return (
    <section className="relative overflow-hidden border-b border-line" aria-label="Hero">
      {/* 64px Hero Grid + Crosshairs */}
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Soft colored glow blob behind planet (12% opacity) */}
      <div
        className="pointer-events-none absolute right-[8%] top-[18%] w-[380px] h-[380px] rounded-full opacity-12"
        style={{
          background:
            'radial-gradient(circle, #FF6A00 0%, #4DA8E0 45%, #2AFFB2 75%, transparent 100%)',
          filter: 'blur(72px)',
        }}
        aria-hidden="true"
      />

      {/* Sweeping sine/orbit curve with travelling dot */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
        viewBox="0 0 1240 680"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          id="hero-sine-path"
          d="M -40 520 C 260 60, 480 620, 790 220 C 980 -20, 1120 420, 1300 180"
          stroke="rgba(237, 230, 211, 0.24)"
          strokeWidth="1.25"
        />
        <circle r="4" fill="var(--accent)">
          <animateMotion
            dur="14s"
            repeatCount="indefinite"
            path="M -40 520 C 260 60, 480 620, 790 220 C 980 -20, 1120 420, 1300 180"
          />
        </circle>
      </svg>

      {/* Vertical side text (hidden on mobile) */}
      <div
        className="hidden xl:flex pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 -rotate-90 origin-center text-[10px] text-muted uppercase tracking-[0.26em] whitespace-nowrap"
        style={{ fontFamily: 'var(--font-mono)' }}
        aria-hidden="true"
      >
        REWIND 2026 · {rewinds.length} PAGES · EXPERIMENTAL
      </div>

      {/* Ruler tick marks along right edge */}
      <div
        className="hidden xl:flex pointer-events-none absolute right-2 top-24 bottom-24 flex-col justify-between items-end opacity-40"
        aria-hidden="true"
      >
        {Array.from({ length: 12 }, (_, i) => (
          <span
            key={i}
            className={`block bg-fg ${i % 3 === 0 ? 'w-3 h-[1px]' : 'w-1.5 h-[1px]'}`}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 pt-8 pb-10 min-h-[calc(100svh-56px)] flex flex-col justify-between gap-8">
        {/* Top status line */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-3">
          <div
            className="text-xs text-fg uppercase tracking-widest flex items-center gap-2"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <span className="inline-block w-2 h-2 bg-accent" aria-hidden="true" />
            <span>SYSTEM ONLINE /// REWIND 2026 &gt;&gt;&gt;</span>
          </div>

          <div className="flex items-center gap-3 text-muted">
            <span className="text-[10px] uppercase tracking-widest" style={{ fontFamily: 'var(--font-mono)' }}>
              INDEX: {rewinds.length}
            </span>
            <Barcode seed="all-rewinds-2026-hero" height={18} className="w-24 text-fg/80" />
          </div>
        </div>

        {/* 12-col Poster Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 8 cols: Headline stack + subtext + terminal search + buttons */}
          <div className="lg:col-span-8 flex flex-col gap-5">
            <div className="relative">
              {/* Crosshair marker */}
              <span
                className="hidden sm:inline-block absolute -top-4 right-4 text-accent text-sm select-none"
                style={{ fontFamily: 'var(--font-mono)' }}
                aria-hidden="true"
              >
                +
              </span>

              <h1 className="flex flex-col leading-[0.94]">
                <span
                  className="text-[clamp(2.3rem,5.4vw,4.6rem)] font-extrabold text-fg uppercase tracking-tight"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  EVERY REWIND
                </span>
                <span
                  className="poster-outline-text text-[clamp(3.2rem,8vw,6.8rem)] font-extrabold uppercase tracking-tight my-1"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  2026
                </span>
                <span
                  className="text-[clamp(2rem,4.5vw,3.6rem)] font-bold text-accent uppercase tracking-normal"
                  style={{ fontFamily: 'var(--font-pixel)' }}
                >
                  {scrambledLine3}
                </span>
              </h1>
            </div>

            <p className="max-w-xl text-sm sm:text-base text-muted leading-relaxed">
              Find your year in review from the tools you use. Tick them off as you go.
            </p>

            {/* Terminal Search */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                scrollToGrid();
              }}
              className="max-w-xl"
              role="search"
            >
              <SearchBox
                ref={searchRef}
                id="hero-search"
                value={query}
                onChange={handleQueryChange}
                showShortcut
              />
            </form>

            {/* Two square buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={scrollToGrid}
                className="btn-poster btn-poster-accent px-5 py-3 text-xs font-bold uppercase tracking-widest cursor-pointer"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                BROWSE ALL ▸
              </button>
              <Link
                to="/submit"
                className="btn-poster px-5 py-3 border border-line-strong bg-surface text-xs font-bold text-fg hover:border-accent hover:text-accent uppercase tracking-widest"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                SUBMIT
              </Link>
            </div>
          </div>

          {/* Right 4 cols: Framed art panel (DitherCanvas) + DATA CARD */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {/* Framed Art Panel (14px radius allowed on art panel) */}
            <div className="relative border border-line-strong bg-surface rounded-[14px] p-4 pb-8 overflow-visible">
              <div className="flex items-center justify-between text-[10px] text-muted uppercase tracking-widest mb-2" style={{ fontFamily: 'var(--font-mono)' }}>
                <span>ORBITAL BODY // 01</span>
                <span>BAYER 4X4</span>
              </div>

              <div className="hero-grid border border-line rounded-[8px] flex items-center justify-center py-4 bg-ink">
                <DitherCanvas className="w-44 h-44 sm:w-48 sm:h-48" />
              </div>

              {/* Overlapping accent-filled caption box */}
              <div
                className="absolute -bottom-3 -left-2 sm:-left-3 bg-accent text-ink px-3 py-1.5 border border-ink text-[11px] font-bold uppercase tracking-wider shadow-[3px_3px_0_#07080A]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                SECTOR: YEAR_IN_REVIEW_26
              </div>
            </div>

            {/* DATA CARD panel */}
            <div className="panel p-4 mt-2">
              <div className="flex items-center justify-between border-b border-line pb-2 mb-3">
                <span
                  className="text-xs font-bold text-fg uppercase tracking-widest"
                  style={{ fontFamily: 'var(--font-pixel)' }}
                >
                  DATA CARD
                </span>
                <span className="text-[10px] text-accent" style={{ fontFamily: 'var(--font-mono)' }}>
                  LIVE +
                </span>
              </div>

              <dl className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs" style={{ fontFamily: 'var(--font-mono)' }}>
                <div className="flex justify-between border-b border-line pb-1">
                  <dt className="text-muted">REWINDS</dt>
                  <dd className="text-fg font-semibold">{rewinds.length}</dd>
                </div>
                <div className="flex justify-between border-b border-line pb-1">
                  <dt className="text-muted">CATEGORIES</dt>
                  <dd className="text-fg font-semibold">{activeCategoryCount}</dd>
                </div>
                <div className="flex justify-between border-b border-line pb-1">
                  <dt className="text-muted">REPAIRED</dt>
                  <dd className="text-accent font-semibold">{visitedCount}</dd>
                </div>
                <div className="flex justify-between border-b border-line pb-1">
                  <dt className="text-muted">DEAD PIXELS</dt>
                  <dd className="text-px-green font-semibold">{deadPixelsFound}/8</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Bottom: Accent-filled Ticker Strip */}
        <div
          className="relative bg-accent text-ink border border-ink overflow-hidden py-2"
          style={{
            maskImage: 'linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent)',
          }}
        >
          <div className="flex items-center gap-4 w-max animate-ticker-marquee">
            {tickerItems.map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="flex items-center gap-4 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollToCard(item.id)}
                  className="inline-flex items-center gap-2 px-1.5 py-0.5 hover:bg-ink hover:text-accent transition-colors cursor-pointer"
                  aria-label={`Jump to ${item.name}`}
                >
                  <Logo url={item.url} name={item.name} logo={item.logo} size={24} padding={3} />
                  <span
                    className="text-xs font-bold uppercase tracking-wider whitespace-nowrap"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {item.name}
                  </span>
                </button>
                <span className="text-xs font-bold" aria-hidden="true">+</span>
                {idx % 3 === 0 && (
                  <Barcode seed={`ticker-${item.id}`} height={14} className="w-10 opacity-75" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
