import { useEffect, useRef } from 'react';
import rewinds from '../../data/rewinds.json';
import { CATEGORIES, type Category, type Rewind } from '../../types';
import { SearchBox } from '../SearchBox';
import { Logo } from '../Logo';

const allRewinds = rewinds as Rewind[];

interface Props {
  query: string;
  onQueryChange: (q: string) => void;
  activeCategory: Category | null;
  onCategorySelect: (cat: Category | null) => void;
}

export function Hero({ query, onQueryChange, activeCategory, onCategorySelect }: Props) {
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((e.key === '/' && !isTyping) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleQuickCategory = (cat: Category | null) => {
    onCategorySelect(cat);
    document.getElementById('rewinds')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    document.getElementById('rewinds')?.scrollIntoView({ behavior: 'smooth' });
  };

  const marqueeItems = [...allRewinds, ...allRewinds];

  return (
    <section className="relative overflow-hidden pt-16 sm:pt-24 pb-12" aria-label="Introduction">
      <div className="pointer-events-none absolute inset-0 hero-radial-glow" aria-hidden="true" />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
        <div
          className="inline-flex items-center gap-2 rounded-chip border border-border bg-surface px-3.5 py-1 text-xs text-secondary mb-6"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
          <span>Rewind 2026 · {allRewinds.length} pages and counting</span>
        </div>

        <h1 className="mx-auto max-w-3xl text-4xl sm:text-5xl md:text-[56px] font-semibold leading-[1.08] tracking-[-0.035em] bg-gradient-to-b from-[#FAFAFA] to-[#A1A1AA] bg-clip-text text-transparent">
          Every Rewind 2026, in one place.
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base sm:text-lg text-secondary leading-relaxed">
          Find your year in review from the tools you use. Tick them off as you go.
        </p>

        <form onSubmit={handleSearchSubmit} className="mx-auto mt-8 max-w-xl" role="search">
          <SearchBox
            ref={searchInputRef}
            id="hero-search"
            value={query}
            onChange={onQueryChange}
            placeholder="Search tools, wrapped, or year-in-review pages…"
            showShortcut
          />
        </form>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => handleQuickCategory(null)}
            className={`px-3 py-1 rounded-chip text-xs font-medium border transition duration-150 ${
              activeCategory === null
                ? 'bg-accent text-accent-text border-accent'
                : 'bg-surface text-secondary border-border hover:border-border-hover hover:text-fg'
            }`}
          >
            All
          </button>
          {(Object.entries(CATEGORIES) as [Category, string][]).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => handleQuickCategory(key)}
              className={`px-3 py-1 rounded-chip text-xs font-medium border transition duration-150 ${
                activeCategory === key
                  ? 'bg-accent text-accent-text border-accent'
                  : 'bg-surface text-secondary border-border hover:border-border-hover hover:text-fg'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Marquee of 64px logo tiles with edge fade masks */}
      <div
        className="relative mt-14 max-w-[1200px] mx-auto overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
        }}
        aria-label="Featured tools"
      >
        <div className="flex w-max gap-4 animate-marquee py-1">
          {marqueeItems.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="flex items-center gap-3 rounded-card border border-border bg-surface px-3 py-2.5 shrink-0"
            >
              <Logo url={item.url} name={item.name} logo={item.logo} size={64} />
              <div className="pr-2 text-left">
                <div className="text-sm font-medium text-fg whitespace-nowrap">{item.name}</div>
                <div className="text-[11px] text-muted" style={{ fontFamily: 'var(--font-mono)' }}>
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
