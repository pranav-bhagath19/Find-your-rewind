import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import rewinds from '../../data/rewinds.json';
import { CATEGORIES, type Rewind } from '../../types';
import { useVisited } from '../../contexts/VisitedContext';
import { SearchBox } from '../SearchBox';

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    document.getElementById('rewinds')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="border-b border-border bg-bg pt-12 pb-10 sm:pt-16 sm:pb-12" aria-label="Introduction">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <div
            className="inline-flex items-center gap-2 rounded-badge border border-border bg-surface px-2.5 py-0.5 text-xs text-secondary mb-4"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true" />
            <span>2026 directory · {allRewinds.length} rewinds · {visitedCount} visited</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-[42px] font-bold text-fg leading-[1.15]">
            Every Rewind 2026, in one place.
          </h1>

          <p className="mt-3 text-base text-secondary leading-relaxed">
            Find your year in review from the tools you use. Tick them off as you go.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row gap-3" role="search">
            <SearchBox
              ref={searchRef}
              id="hero-search"
              value={query}
              onChange={onQueryChange}
              placeholder="Search tools, wrapped, or year-in-review…"
              showShortcut
              className="flex-1"
            />
            <Link
              to="/submit"
              className="inline-flex items-center justify-center rounded-button border border-border bg-surface px-4 py-2 text-sm font-medium text-fg hover:border-border-hover hover:bg-surface-raised transition-colors duration-150 shrink-0"
            >
              Submit a Rewind
            </Link>
          </form>

          <div
            className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <span>{Object.keys(CATEGORIES).length} categories</span>
            <span>·</span>
            <span>localStorage progress</span>
            <span>·</span>
            <span>no tracking</span>
          </div>
        </div>
      </div>
    </section>
  );
}
