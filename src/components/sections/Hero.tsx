import { useEffect, useRef } from 'react';
import rewinds from '../../data/rewinds.json';
import { CATEGORIES, type Rewind } from '../../types';
import { useVisited } from '../../contexts/VisitedContext';
import { SearchBox } from '../SearchBox';
import { Logo } from '../Logo';

const allRewinds = rewinds as Rewind[];

interface Props {
  query: string;
  onQueryChange: (q: string) => void;
}

export function Hero({ query, onQueryChange }: Props) {
  const searchRef = useRef<HTMLInputElement>(null);
  const { visitedCount } = useVisited();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((e.key === '/' && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollToGrid = () => {
    document.getElementById('rewinds')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    scrollToGrid();
  };

  const marqueeItems = [...allRewinds, ...allRewinds];

  return (
    <section className="relative pt-14 pb-12 overflow-hidden" aria-label="Arcade hero">
      <div className="max-w-[1200px] mx-auto px-4 text-center">
        <div
          className="inline-flex items-center gap-2 px-3 py-1 border-2 border-cyan bg-panel text-xs text-cyan mb-6"
          style={{ fontFamily: 'var(--font-label)' }}
        >
          <span>PRESS START</span>
          <span className="inline-block w-2 h-3 bg-cyan animate-pixel-blink" aria-hidden="true" />
        </div>

        <h1
          className="mx-auto max-w-4xl text-2xl sm:text-3xl md:text-4xl text-fg leading-[1.45]"
          style={{
            fontFamily: 'var(--font-pixel)',
            textShadow: '4px 4px 0 var(--color-magenta)',
          }}
        >
          EVERY REWIND 2026, IN ONE PLACE
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-sm sm:text-base text-secondary">
          Find your year in review from the tools you use. Tick them off as you go.
        </p>

        <form onSubmit={handleSubmit} className="mx-auto mt-8 max-w-xl text-left" role="search">
          <SearchBox
            ref={searchRef}
            id="hero-search"
            label="INSERT QUERY"
            value={query}
            onChange={onQueryChange}
            placeholder="Search tools, wrapped, or year-in-review…"
            showShortcut
          />
        </form>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={scrollToGrid}
            className="pixel-btn px-6 py-3 bg-magenta text-bg border-4 border-border-bright text-xs sm:text-sm"
            style={{ fontFamily: 'var(--font-pixel)' }}
          >
            START ▶
          </button>
        </div>

        <div className="mt-10 grid grid-cols-3 max-w-xl mx-auto gap-3">
          <div className="border-2 border-border bg-panel p-3 pixel-shadow">
            <div className="text-base sm:text-lg text-cyan" style={{ fontFamily: 'var(--font-pixel)' }}>
              {allRewinds.length}
            </div>
            <div className="mt-1 text-[10px] text-secondary uppercase" style={{ fontFamily: 'var(--font-label)' }}>
              REWINDS
            </div>
          </div>
          <div className="border-2 border-border bg-panel p-3 pixel-shadow">
            <div className="text-base sm:text-lg text-yellow" style={{ fontFamily: 'var(--font-pixel)' }}>
              {Object.keys(CATEGORIES).length}
            </div>
            <div className="mt-1 text-[10px] text-secondary uppercase" style={{ fontFamily: 'var(--font-label)' }}>
              CATEGORIES
            </div>
          </div>
          <div className="border-2 border-border bg-panel p-3 pixel-shadow">
            <div className="text-base sm:text-lg text-green" style={{ fontFamily: 'var(--font-pixel)' }}>
              {visitedCount}
            </div>
            <div className="mt-1 text-[10px] text-secondary uppercase" style={{ fontFamily: 'var(--font-label)' }}>
              OPENED
            </div>
          </div>
        </div>
      </div>

      {/* Marquee of 64x64 white logo tiles */}
      <div className="mt-12 max-w-[1200px] mx-auto overflow-hidden border-y-4 border-border bg-panel py-4" aria-label="Featured tools">
        <div className="flex w-max gap-6 animate-pixel-marquee px-4">
          {marqueeItems.map((item, idx) => (
            <div key={`${item.id}-${idx}`} className="flex items-center gap-3 shrink-0">
              <Logo url={item.url} name={item.name} logo={item.logo} category={item.category} size={64} />
              <div className="text-left pr-2">
                <div className="text-sm font-bold text-fg whitespace-nowrap">{item.name}</div>
                <div className="text-[10px] text-secondary uppercase" style={{ fontFamily: 'var(--font-label)' }}>
                  {CATEGORIES[item.category]}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
