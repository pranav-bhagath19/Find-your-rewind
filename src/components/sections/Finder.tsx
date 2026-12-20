import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import rewinds from '../../data/rewinds.json';
import { CATEGORIES, type Category, type Rewind } from '../../types';
import { useVisited } from '../../contexts/VisitedContext';
import { FilterChips } from '../FilterChips';
import { SearchBox } from '../SearchBox';
import { Card } from '../Card';

const allRewinds = rewinds as Rewind[];
type SortOption = 'newest' | 'az';

interface Props {
  query: string;
  onQueryChange: (q: string) => void;
  activeCategory: Category | null;
  onCategorySelect: (cat: Category | null) => void;
  fixedCategory?: Category;
  showSearchInToolbar?: boolean;
}

function DeadPixelEmptyArt() {
  return (
    <div className="mx-auto grid grid-cols-6 gap-1 w-14 h-14 p-2 rounded-card border border-border bg-bg" aria-hidden="true">
      <span className="w-1.5 h-1.5 bg-px-red" />
      <span className="w-1.5 h-1.5 bg-transparent" />
      <span className="w-1.5 h-1.5 bg-px-white/40" />
      <span className="w-1.5 h-1.5 bg-transparent" />
      <span className="w-1.5 h-1.5 bg-px-blue" />
      <span className="w-1.5 h-1.5 bg-transparent" />
      <span className="w-1.5 h-1.5 bg-transparent" />
      <span className="w-1.5 h-1.5 bg-px-green" />
      <span className="w-1.5 h-1.5 bg-transparent" />
      <span className="w-1.5 h-1.5 bg-px-red/70" />
      <span className="w-1.5 h-1.5 bg-transparent" />
      <span className="w-1.5 h-1.5 bg-px-white/60" />
      <span className="w-1.5 h-1.5 bg-px-blue/60" />
      <span className="w-1.5 h-1.5 bg-transparent" />
      <span className="w-1.5 h-1.5 bg-px-white/30" />
      <span className="w-1.5 h-1.5 bg-transparent" />
      <span className="w-1.5 h-1.5 bg-px-green/70" />
      <span className="w-1.5 h-1.5 bg-transparent" />
    </div>
  );
}

export function Finder({
  query,
  onQueryChange,
  activeCategory,
  onCategorySelect,
  fixedCategory,
  showSearchInToolbar = false,
}: Props) {
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [hideVisited, setHideVisited] = useState(false);
  const { isVisited } = useVisited();

  const categoryCounts = useMemo(() => {
    const counts = {} as Record<Category, number>;
    for (const key of Object.keys(CATEGORIES) as Category[]) {
      counts[key] = 0;
    }
    for (const r of allRewinds) {
      counts[r.category] = (counts[r.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const effectiveCategory = fixedCategory ?? activeCategory;

  const filtered = useMemo(() => {
    const result = allRewinds.filter((r) => {
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q || r.name.toLowerCase().includes(q) || r.tagline.toLowerCase().includes(q);
      const matchesCategory = effectiveCategory === null || r.category === effectiveCategory;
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
  }, [query, effectiveCategory, sortBy, hideVisited, isVisited]);

  const baseTotal = fixedCategory ? categoryCounts[fixedCategory] : allRewinds.length;

  const clearFilters = () => {
    onQueryChange('');
    if (!fixedCategory) onCategorySelect(null);
    setHideVisited(false);
  };

  return (
    <section id="rewinds" className="py-10" aria-labelledby="finder-heading">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <h2 id="finder-heading" className="sr-only">
          Rewind directory
        </h2>

        {/* Sticky Glass Toolbar */}
        <div className="sticky top-14 z-30 rounded-card border border-border bg-panel/85 backdrop-blur-md p-4 mb-6 flex flex-col gap-4 space-panel">
          {showSearchInToolbar && (
            <div className="max-w-md">
              <SearchBox value={query} onChange={onQueryChange} />
            </div>
          )}

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {!fixedCategory ? (
              <FilterChips
                active={activeCategory}
                onSelect={onCategorySelect}
                counts={categoryCounts}
                totalCount={allRewinds.length}
              />
            ) : (
              <div className="text-xs text-secondary" style={{ fontFamily: 'var(--font-mono)' }}>
                sector: <span className="text-fg">{CATEGORIES[fixedCategory]}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="flex items-center gap-2">
                <label
                  htmlFor="sort-rewinds"
                  className="text-xs text-muted"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  sort:
                </label>
                <select
                  id="sort-rewinds"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="rounded-input border border-border bg-bg px-2.5 py-1.5 text-xs text-fg hover:border-border-hover"
                >
                  <option value="newest">Newest</option>
                  <option value="az">A–Z</option>
                </select>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={hideVisited}
                onClick={() => setHideVisited((v) => !v)}
                className={`inline-flex items-center gap-2 rounded-input border px-3 py-1.5 text-xs transition-colors duration-150 ${
                  hideVisited
                    ? 'border-accent bg-accent/20 text-fg'
                    : 'border-border bg-bg text-secondary hover:border-border-hover hover:text-fg'
                }`}
              >
                <span>Hide visited</span>
              </button>

              <span
                className="text-xs text-secondary"
                style={{ fontFamily: 'var(--font-mono)' }}
                aria-live="polite"
              >
                {filtered.length}/{baseTotal}
              </span>
            </div>
          </div>
        </div>

        {/* Grid or Empty State */}
        {filtered.length === 0 ? (
          <div className="rounded-card border border-border bg-panel py-16 px-6 text-center space-y-4 space-panel">
            <DeadPixelEmptyArt />
            <h3 className="text-base font-semibold text-fg">No signal.</h3>
            <p className="text-sm text-secondary">
              No rewinds match your current query or filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-2 inline-flex items-center rounded-button bg-accent px-4 py-2 text-xs font-medium text-accent-text hover:bg-accent-hover transition-colors"
            >
              No signal. Clear filters
            </button>
          </div>
        ) : (
          <motion.ul
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 list-none p-0 m-0"
            role="list"
          >
            {filtered.map((r, idx) => (
              <motion.li
                key={r.id}
                layout
                className="h-full"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.16, delay: Math.min(idx * 0.02, 0.18) }}
              >
                <Card rewind={r} />
              </motion.li>
            ))}
          </motion.ul>
        )}
      </div>
    </section>
  );
}
