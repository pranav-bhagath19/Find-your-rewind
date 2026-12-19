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

function PixelSadFace() {
  return (
    <svg width="48" height="48" viewBox="0 0 8 8" className="mx-auto" style={{ imageRendering: 'pixelated' }} aria-hidden="true">
      <rect width="8" height="8" fill="#1C1C3A" />
      <rect x="2" y="2" width="1" height="1" fill="#FACC15" />
      <rect x="5" y="2" width="1" height="1" fill="#FACC15" />
      <rect x="2" y="5" width="4" height="1" fill="#FF4D8D" />
      <rect x="1" y="6" width="1" height="1" fill="#FF4D8D" />
      <rect x="6" y="6" width="1" height="1" fill="#FF4D8D" />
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
    <section id="rewinds" className="py-12" aria-labelledby="finder-heading">
      <div className="max-w-[1200px] mx-auto px-4">
        <h2 id="finder-heading" className="sr-only">
          Rewind Finder
        </h2>

        {/* Toolbar */}
        <div className="border-4 border-border-bright bg-panel p-4 mb-8 pixel-shadow flex flex-col gap-4">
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
              <div className="text-xs uppercase text-cyan" style={{ fontFamily: 'var(--font-label)' }}>
                SECTOR: {CATEGORIES[fixedCategory]}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="flex items-center gap-2">
                <label
                  htmlFor="sort-rewinds"
                  className="text-[11px] uppercase text-secondary"
                  style={{ fontFamily: 'var(--font-label)' }}
                >
                  SORT
                </label>
                <select
                  id="sort-rewinds"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="border-2 border-border-bright bg-bg px-2.5 py-1.5 text-xs text-fg"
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
                className="pixel-btn inline-flex items-center gap-2 border-2 border-border-bright px-3 py-1.5 text-[11px] uppercase"
                style={{
                  fontFamily: 'var(--font-label)',
                  backgroundColor: hideVisited ? 'var(--color-yellow)' : 'var(--color-bg)',
                  color: hideVisited ? 'var(--color-bg)' : 'var(--color-fg)',
                }}
              >
                <span>HIDE VISITED: {hideVisited ? 'ON' : 'OFF'}</span>
              </button>

              <span
                className="text-xs text-secondary uppercase"
                style={{ fontFamily: 'var(--font-label)' }}
                aria-live="polite"
              >
                {filtered.length}/{baseTotal}
              </span>
            </div>
          </div>
        </div>

        {/* Grid or Empty State */}
        {filtered.length === 0 ? (
          <div className="border-4 border-magenta bg-panel py-14 px-6 text-center pixel-shadow space-y-4">
            <PixelSadFace />
            <h3
              className="text-base sm:text-lg text-magenta"
              style={{ fontFamily: 'var(--font-pixel)' }}
            >
              NO RESULTS FOUND
            </h3>
            <p className="text-sm text-secondary">
              Try another search term or clear your active filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="pixel-btn inline-flex items-center px-4 py-2.5 bg-cyan text-bg border-2 border-border-bright text-xs"
              style={{ fontFamily: 'var(--font-pixel)' }}
            >
              CLEAR FILTERS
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
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.25,
                  ease: [0, 0, 1, 1],
                  delay: Math.min(idx * 0.04, 0.24),
                }}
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
