import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import rewinds from '../../data/rewinds.json';
import { CATEGORIES, type Category, type Rewind } from '../../types';
import { useVisited } from '../../contexts/VisitedContext';
import { SearchBox } from '../SearchBox';
import { FilterChips } from '../FilterChips';
import { Card } from '../Card';
import '../../sections/public-query-playground/style.css';

const allRewinds = rewinds as Rewind[];
type SortOption = 'newest' | 'az';

interface FinderProps {
  fixedCategory?: Category;
  title?: string;
  subtitle?: string;
}

export function Finder({
  fixedCategory,
  title = 'Find your 2026 Rewinds.',
  subtitle = 'Search by tool, filter by category, and tick off each year-in-review as you visit it.',
}: FinderProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [hideVisited, setHideVisited] = useState(false);
  const { isVisited } = useVisited();

  const query = searchParams.get('q') ?? '';
  const rawCategory = searchParams.get('c');
  const activeCategory: Category | null = fixedCategory
    ? fixedCategory
    : rawCategory && rawCategory in CATEGORIES
      ? (rawCategory as Category)
      : null;

  const setQuery = (next: string) => {
    const params = new URLSearchParams(searchParams);
    if (next) params.set('q', next);
    else params.delete('q');
    setSearchParams(params, { replace: true });
  };

  const handleCategorySelect = (cat: Category | null) => {
    const params = new URLSearchParams(searchParams);
    if (cat) params.set('c', cat);
    else params.delete('c');
    setSearchParams(params, { replace: true });
  };

  const filtered = useMemo(() => {
    const result = allRewinds.filter((r) => {
      const matchesQuery =
        r.name.toLowerCase().includes(query.toLowerCase()) ||
        r.tagline.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = activeCategory === null || r.category === activeCategory;
      const matchesVisited = !hideVisited || !isVisited(r.id);
      return matchesQuery && matchesCategory && matchesVisited;
    });

    result.sort((a, b) => {
      if (sortBy === 'az') return a.name.localeCompare(b.name);
      const dateA = new Date(a.addedOn).getTime();
      const dateB = new Date(b.addedOn).getTime();
      if (dateA !== dateB) return dateB - dateA;
      return a.name.localeCompare(b.name);
    });

    return result;
  }, [query, activeCategory, sortBy, hideVisited, isVisited]);

  return (
    <div className="public-query-playground-root" id="finder">
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-[1240px] mx-auto" aria-labelledby="finder-heading">
        <div className="mb-8 flex flex-col gap-3">
          <span
            className="text-xs uppercase tracking-widest"
            style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-badge-text)' }}
          >
            REWIND FINDER
          </span>
          <h2 id="finder-heading" className="text-3xl sm:text-4xl font-medium tracking-tight text-fg">
            {title}
          </h2>
          <p className="text-base text-muted max-w-2xl">{subtitle}</p>
        </div>

        <div
          className="rounded-panel border border-border bg-bg-elevated overflow-hidden"
          style={{ boxShadow: 'var(--shadow-card)' }}
        >
          {/* Terminal-style topbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-border-subtle bg-bg">
            <div className="flex items-center gap-2 text-xs text-muted" style={{ fontFamily: 'var(--font-mono)' }}>
              <span className="inline-block w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
              <span>all-rewinds // 2026</span>
            </div>
            <div className="text-xs text-muted" style={{ fontFamily: 'var(--font-mono)' }}>
              {filtered.length} of {allRewinds.length} shown
            </div>
          </div>

          {/* Search, filters, sort, hide-visited */}
          <div className="p-4 sm:p-5 border-b border-border-subtle flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
              <div className="flex-1 max-w-md">
                <SearchBox value={query} onChange={setQuery} />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <label htmlFor="sort-by" className="text-xs text-muted" style={{ fontFamily: 'var(--font-mono)' }}>
                    SORT
                  </label>
                  <select
                    id="sort-by"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="rounded-button border border-border bg-bg px-3 py-1.5 text-sm text-fg focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="newest">Newest</option>
                    <option value="az">A–Z</option>
                  </select>
                </div>

                <label className="inline-flex items-center gap-2 cursor-pointer select-none rounded-button border border-border bg-bg px-3 py-1.5 text-sm text-fg hover:border-border-hover transition">
                  <input
                    type="checkbox"
                    checked={hideVisited}
                    onChange={(e) => setHideVisited(e.target.checked)}
                    className="accent-accent"
                  />
                  <span>Hide visited</span>
                </label>
              </div>
            </div>

            {!fixedCategory && (
              <FilterChips active={activeCategory} onSelect={handleCategorySelect} />
            )}
          </div>

          {/* Results Grid */}
          <div className="p-4 sm:p-5">
            {filtered.length === 0 ? (
              <div className="py-16 text-center text-muted">
                <p className="text-base">No rewinds match your current filter.</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    if (!fixedCategory) handleCategorySelect(null);
                    setHideVisited(false);
                  }}
                  className="mt-3 inline-flex items-center rounded-button border border-border px-3 py-1.5 text-sm text-fg hover:bg-surface-hover transition"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 list-none p-0 m-0" role="list">
                {filtered.map((r) => (
                  <motion.li
                    key={r.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Card rewind={r} />
                  </motion.li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
