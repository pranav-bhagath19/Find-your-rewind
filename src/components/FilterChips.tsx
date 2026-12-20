import { CATEGORY_COLOR_VAR } from '../lib/categoryColors';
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
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-badge text-xs font-medium border transition-colors duration-150"
        style={{
          borderColor: active === null ? 'var(--color-accent)' : 'var(--color-border)',
          backgroundColor:
            active === null ? 'color-mix(in srgb, var(--color-accent) 18%, transparent)' : 'var(--color-bg)',
          color: active === null ? 'var(--color-fg)' : 'var(--color-secondary)',
        }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-fg" aria-hidden="true" />
        <span>All</span>
        {typeof totalCount === 'number' && (
          <span style={{ fontFamily: 'var(--font-mono)' }} className="text-[11px] text-secondary">
            {totalCount}
          </span>
        )}
      </button>

      {(Object.entries(CATEGORIES) as [Category, string][]).map(([key, label]) => {
        const count = counts ? (counts[key] ?? 0) : null;
        if (count === 0) return null;
        const isActive = active === key;
        const color = CATEGORY_COLOR_VAR[key];
        return (
          <button
            key={key}
            type="button"
            onClick={() => onSelect(key)}
            aria-pressed={isActive}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-badge text-xs font-medium border transition-colors duration-150"
            style={{
              borderColor: isActive ? color : 'var(--color-border)',
              backgroundColor: isActive ? `color-mix(in srgb, ${color} 18%, transparent)` : 'var(--color-bg)',
              color: isActive ? 'var(--color-fg)' : 'var(--color-secondary)',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} aria-hidden="true" />
            <span>{label}</span>
            {count !== null && (
              <span style={{ fontFamily: 'var(--font-mono)' }} className="text-[11px] text-secondary">
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
