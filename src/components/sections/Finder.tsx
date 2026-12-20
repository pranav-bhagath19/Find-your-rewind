import { useMemo } from 'react';
import { Eye, EyeOff, Radio } from 'lucide-react';
import { type Category, type Rewind } from '../../types';
import { Card } from '../Card';
import { FilterChips } from '../FilterChips';
import { SearchBox } from '../SearchBox';
import { useVisited } from '../../contexts/VisitedContext';
import { Barcode } from '../Barcode';

export type SortMode = 'newest' | 'az';

interface FinderProps {
  rewinds: Rewind[];
  query: string;
  onQueryChange: (q: string) => void;
  selectedCategory: Category | 'all';
  onCategoryChange: (c: Category | 'all') => void;
  sortMode: SortMode;
  onSortChange: (s: SortMode) => void;
  hideVisited: boolean;
  onHideVisitedChange: (v: boolean) => void;
  showCategoryFilter?: boolean;
  showSearchInToolbar?: boolean;
  featuredLayout?: boolean;
  sectionTitle?: string;
  sectionIndex?: string;
}

export function Finder({
  rewinds,
  query,
  onQueryChange,
  selectedCategory,
  onCategoryChange,
  sortMode,
  onSortChange,
  hideVisited,
  onHideVisitedChange,
  showCategoryFilter = true,
  showSearchInToolbar = false,
  featuredLayout = true,
  sectionTitle = 'Featured.',
  sectionIndex = '01 / 03',
}: FinderProps) {
  const { isVisited } = useVisited();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = rewinds.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (hideVisited && isVisited(item.id)) return false;
      if (q) {
        const hay = `${item.name} ${item.tagline} ${item.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortMode === 'az') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return [...list].sort((a, b) => b.addedOn.localeCompare(a.addedOn));
  }, [rewinds, selectedCategory, hideVisited, query, sortMode, isVisited]);

  const featuredIds = useMemo(() => {
    if (!featuredLayout || query.trim() || selectedCategory !== 'all' || hideVisited) {
      return new Set<string>();
    }
    return new Set(filtered.filter((r) => r.featured).slice(0, 4).map((r) => r.id));
  }, [featuredLayout, query, selectedCategory, hideVisited, filtered]);

  const clearFilters = () => {
    onQueryChange('');
    onCategoryChange('all');
    onHideVisitedChange(false);
  };

  return (
    <section id="rewinds" className="scroll-mt-14 py-12 sm:py-16" aria-labelledby="finder-heading">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        {/* Section Title Header */}
        <div className="flex items-end justify-between gap-4 pb-6">
          <div>
            <div
              className="text-xs text-accent uppercase tracking-widest mb-1"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {sectionIndex} /// DIRECTORY
            </div>
            <h2
              id="finder-heading"
              className="text-3xl sm:text-5xl font-extrabold text-fg tracking-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {sectionTitle}
            </h2>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-xs text-muted" style={{ fontFamily: 'var(--font-mono)' }}>
            <span>SIGNAL: ACTIVE</span>
            <Barcode seed="finder-header" height={18} className="w-20 text-fg/60" />
          </div>
        </div>

        {/* Sticky Ruled Toolbar (solid ink, no blur) */}
        <div className="sticky top-14 z-30 bg-bg border-y border-line py-2.5 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {showCategoryFilter ? (
              <FilterChips
                rewinds={rewinds}
                selected={selectedCategory}
                onSelect={onCategoryChange}
              />
            ) : (
              <div className="flex-1 max-w-md">
                {showSearchInToolbar && (
                  <SearchBox
                    id="category-search"
                    value={query}
                    onChange={onQueryChange}
                    showShortcut
                  />
                )}
              </div>
            )}

            <div
              className="flex flex-wrap items-center gap-2.5 shrink-0 text-xs"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <label htmlFor="sort-select" className="sr-only">
                Sort Rewinds
              </label>
              <select
                id="sort-select"
                value={sortMode}
                onChange={(e) => onSortChange(e.target.value as SortMode)}
                className="bg-surface border border-line px-2.5 py-1.5 text-fg uppercase tracking-wider focus:border-accent focus:outline-none cursor-pointer"
              >
                <option value="newest">SORT: NEWEST</option>
                <option value="az">SORT: A–Z</option>
              </select>

              <button
                type="button"
                role="switch"
                aria-checked={hideVisited}
                onClick={() => onHideVisitedChange(!hideVisited)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 border uppercase tracking-wider transition-colors cursor-pointer ${
                  hideVisited
                    ? 'border-accent bg-accent text-ink font-bold'
                    : 'border-line bg-surface text-fg hover:border-accent'
                }`}
              >
                {hideVisited ? (
                  <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>HIDE VISITED</span>
              </button>

              <span className="px-2.5 py-1.5 border border-line bg-ink text-muted">
                {String(filtered.length).padStart(2, '0')}/{String(rewinds.length).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>

        {/* Grid or Empty State */}
        {filtered.length === 0 ? (
          <div className="panel bg-surface p-8 sm:p-12 text-center max-w-xl mx-auto">
            <div className="hazard-stripes h-3 w-full mb-6" aria-hidden="true" />
            <Radio className="w-8 h-8 text-accent mx-auto mb-3" aria-hidden="true" />
            <div
              className="text-3xl sm:text-4xl text-fg uppercase mb-2"
              style={{ fontFamily: 'var(--font-anton)' }}
            >
              NO RESULTS FOUND
            </div>
            <p className="text-sm text-muted mb-6">
              No Rewinds match the active query or filter parameters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="btn-poster btn-poster-accent px-5 py-2.5 text-xs font-bold uppercase tracking-widest cursor-pointer"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              CLEAR FILTERS ▸
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:grid-flow-dense gap-[1px] bg-line border border-line">
            {filtered.map((item, idx) => (
              <Card
                key={item.id}
                rewind={item}
                index={idx}
                featuredSpan={featuredIds.has(item.id)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
