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

function PixelAstronaut() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 12 12"
      className="mx-auto opacity-85"
      style={{ imageRendering: 'pixelated' }}
      aria-hidden="true"
    >
      <rect x="4" y="1" width="4" height="1" fill="#F2F4FF" />
      <rect x="3" y="2" width="6" height="3" fill="#F2F4FF" />
      <rect x="4" y="3" width="4" height="1" fill="#3EE6FF" />
      <rect x="3" y="5" width="6" height="4" fill="#A3A8CC" />
      <rect x="2" y="6" width="1" height="2" fill="#F2F4FF" />
      <rect x="9" y="6" width="1" height="2" fill="#F2F4FF" />
      <rect x="4" y="9" width="1" height="2" fill="#F2F4FF" />
      <rect x="7" y="9" width="1" height="2" fill="#F2F4FF" />
    </svg>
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
    <section id="rewinds" className="py-12 sm:py-16" aria-labelledby="finder-heading">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <h2 id="finder-heading" className="sr-only">
          Rewind directory
        </h2>

        {/* Borderless sticky floating pill toolbar */}
        <div className="sticky top-20 z-30 mb-8 flex flex-col gap-3">
          {showSearchInToolbar && (
            <div className="max-w-md">
              <SearchBox value={query} onChange={onQueryChange} />
            </div>
          )}

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            {!fixedCategory ? (
              <FilterChips
                active={activeCategory}
                onSelect={onCategorySelect}
                counts={categoryCounts}
                totalCount={allRewinds.length}
              />
            ) : (
              <div
                className="inline-flex items-center gap-2 rounded-full glass-pill px-4 py-1.5 text-xs text-secondary w-fit"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                sector: <span className="text-fg">{CATEGORIES[fixedCategory]}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <select
                id="sort-rewinds"
                aria-label="Sort rewinds"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rounded-full glass-pill px-3.5 py-1.5 text-xs text-fg focus:outline-none"
              >
                <option value="newest" className="bg-[#0B0D1C]">Sort: Newest</option>
                <option value="az" className="bg-[#0B0D1C]">Sort: A–Z</option>
              </select>

              <button
                type="button"
                role="switch"
                aria-checked={hideVisited}
                onClick={() => setHideVisited((v) => !v)}
                className="rounded-full glass-pill px-3.5 py-1.5 text-xs transition-all duration-150"
                style={{
                  backgroundColor: hideVisited ? 'rgba(124, 92, 255, 0.25)' : 'rgba(11, 13, 28, 0.55)',
                  color: hideVisited ? 'var(--color-fg)' : 'var(--color-secondary)',
                }}
              >
                Hide visited
              </button>

              <span
                className="rounded-full glass-pill px-3 py-1.5 text-xs text-secondary"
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
          <div className="glass-card rounded-[32px] py-16 px-6 text-center space-y-4">
            <PixelAstronaut />
            <h3 className="text-lg font-semibold text-fg">No signal.</h3>
            <p className="text-sm text-secondary">
              No rewinds match your current search or filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-2 inline-flex items-center rounded-full px-5 py-2.5 text-xs font-medium text-accent-text transition-opacity hover:opacity-90"
              style={{ background: 'linear-gradient(135deg, var(--color-accent), var(--color-cyan))' }}
            >
              No signal. Clear filters
            </button>
          </div>
        ) : (
          <motion.ul
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 list-none p-0 m-0"
            role="list"
          >
            {filtered.map((r, idx) => (
              <motion.li
                key={r.id}
                layout
                className="h-full"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.25, delay: Math.min((idx % 6) * 0.04, 0.2) }}
              >
                <div
                  className="h-full animate-bob"
                  style={{ animationDelay: `${(idx % 7) * 0.85}s` }}
                >
                  <Card rewind={r} />
                </div>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </div>
    </section>
  );
}
