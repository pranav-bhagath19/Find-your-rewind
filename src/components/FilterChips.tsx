import { CATEGORIES, type Category, type Rewind } from '../types';
import { CATEGORY_COLOR_VAR } from '../lib/categoryColors';

interface FilterChipsProps {
  rewinds: Rewind[];
  selected: Category | 'all';
  onSelect: (category: Category | 'all') => void;
}

export function FilterChips({ rewinds, selected, onSelect }: FilterChipsProps) {
  const counts = rewinds.reduce<Record<string, number>>((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});

  const categories = (Object.keys(CATEGORIES) as Category[]).filter((c) => (counts[c] || 0) > 0);

  return (
    <div
      className="flex items-center gap-4 overflow-x-auto py-1"
      role="tablist"
      aria-label="Filter by category"
      style={{ fontFamily: 'var(--font-mono)', scrollbarWidth: 'none' }}
    >
      <button
        type="button"
        role="tab"
        aria-selected={selected === 'all'}
        onClick={() => onSelect('all')}
        className={`shrink-0 inline-flex items-center gap-1.5 py-2 border-b-2 text-xs uppercase tracking-wider transition-colors cursor-pointer ${
          selected === 'all'
            ? 'border-accent text-accent font-bold'
            : 'border-transparent text-muted hover:text-fg'
        }`}
      >
        <span>01</span>
        <span>ALL</span>
        <span className="text-[10px] opacity-80">{rewinds.length}</span>
      </button>

      {categories.map((cat, idx) => {
        const label = CATEGORIES[cat];
        const color = CATEGORY_COLOR_VAR[cat];
        const active = selected === cat;
        const num = String(idx + 2).padStart(2, '0');
        return (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(cat)}
            className={`shrink-0 inline-flex items-center gap-1.5 py-2 border-b-2 text-xs uppercase tracking-wider transition-colors cursor-pointer ${
              active
                ? 'border-accent text-fg font-bold'
                : 'border-transparent text-muted hover:text-fg'
            }`}
          >
            <span className="text-muted">{num}</span>
            <span
              className="w-2 h-2 inline-block"
              style={{ backgroundColor: color }}
              aria-hidden="true"
            />
            <span>{label.toUpperCase()}</span>
            <span className="text-[10px] opacity-80">{counts[cat]}</span>
          </button>
        );
      })}
    </div>
  );
}
