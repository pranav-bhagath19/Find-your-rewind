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
        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium glass-pill transition-all duration-150"
        style={{
          backgroundColor: active === null ? 'rgba(124, 92, 255, 0.24)' : 'rgba(11, 13, 28, 0.5)',
          boxShadow:
            active === null
              ? 'inset 0 1px 0 rgba(255,255,255,0.2), 0 0 18px rgba(124, 92, 255, 0.35)'
              : 'inset 0 1px 0 rgba(255,255,255,0.08)',
          color: active === null ? 'var(--color-fg)' : 'var(--color-secondary)',
        }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-fg" aria-hidden="true" />
        <span>All</span>
        {typeof totalCount === 'number' && (
          <span style={{ fontFamily: 'var(--font-mono)' }} className="text-[11px] opacity-80">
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
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium glass-pill transition-all duration-150"
            style={{
              backgroundColor: isActive ? `color-mix(in srgb, ${color} 22%, rgba(11,13,28,0.6))` : 'rgba(11, 13, 28, 0.5)',
              boxShadow: isActive
                ? `inset 0 1px 0 rgba(255,255,255,0.22), 0 0 18px color-mix(in srgb, ${color} 35%, transparent)`
                : 'inset 0 1px 0 rgba(255,255,255,0.08)',
              color: isActive ? 'var(--color-fg)' : 'var(--color-secondary)',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} aria-hidden="true" />
            <span>{label}</span>
            {count !== null && (
              <span style={{ fontFamily: 'var(--font-mono)' }} className="text-[11px] opacity-80">
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
