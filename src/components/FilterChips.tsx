import { CATEGORIES, type Category } from '../types';

interface Props {
  active: Category | null;
  onSelect: (category: Category | null) => void;
  counts?: Record<Category, number>;
  totalCount?: number;
  className?: string;
}

export function FilterChips({ active, onSelect, counts, totalCount, className = '' }: Props) {
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`} role="group" aria-label="Filter by category">
      <button
        type="button"
        onClick={() => onSelect(null)}
        aria-pressed={active === null}
        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-badge text-xs font-medium border transition-colors duration-150 ${
          active === null
            ? 'bg-fg text-bg border-fg'
            : 'bg-bg text-secondary border-border hover:border-border-hover hover:text-fg'
        }`}
      >
        <span>All</span>
        {typeof totalCount === 'number' && (
          <span style={{ fontFamily: 'var(--font-mono)' }} className="text-[11px] opacity-75">
            {totalCount}
          </span>
        )}
      </button>

      {(Object.entries(CATEGORIES) as [Category, string][]).map(([key, label]) => {
        const isActive = active === key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => onSelect(key)}
            aria-pressed={isActive}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-badge text-xs font-medium border transition-colors duration-150 ${
              isActive
                ? 'bg-accent text-accent-text border-accent'
                : 'bg-bg text-secondary border-border hover:border-border-hover hover:text-fg'
            }`}
          >
            <span>{label}</span>
            {counts && (
              <span style={{ fontFamily: 'var(--font-mono)' }} className="text-[11px] opacity-75">
                {counts[key] ?? 0}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
