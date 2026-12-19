import type { Category } from '../types';
import { CATEGORIES } from '../types';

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
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-chip text-xs font-medium border transition duration-150 ${
          active === null
            ? 'bg-accent text-accent-text border-accent'
            : 'bg-surface text-secondary border-border hover:border-border-hover hover:text-fg'
        }`}
      >
        <span>All</span>
        {typeof totalCount === 'number' && (
          <span
            className={`text-[11px] ${active === null ? 'text-accent-text/80' : 'text-muted'}`}
            style={{ fontFamily: 'var(--font-mono)' }}
          >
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
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-chip text-xs font-medium border transition duration-150 ${
              isActive
                ? 'bg-accent text-accent-text border-accent'
                : 'bg-surface text-secondary border-border hover:border-border-hover hover:text-fg'
            }`}
          >
            <span>{label}</span>
            {counts && (
              <span
                className={`text-[11px] ${isActive ? 'text-accent-text/80' : 'text-muted'}`}
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {counts[key] ?? 0}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
