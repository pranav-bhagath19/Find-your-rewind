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
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`} role="group" aria-label="Filter by category">
      <button
        type="button"
        onClick={() => onSelect(null)}
        aria-pressed={active === null}
        className="pixel-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] uppercase border-2"
        style={{
          fontFamily: 'var(--font-label)',
          borderColor: 'var(--color-border-bright)',
          backgroundColor: active === null ? 'var(--color-fg)' : 'var(--color-bg)',
          color: active === null ? 'var(--color-bg)' : 'var(--color-fg)',
        }}
      >
        <span>ALL</span>
        {typeof totalCount === 'number' && <span>[{totalCount}]</span>}
      </button>

      {(Object.entries(CATEGORIES) as [Category, string][]).map(([key, label]) => {
        const isActive = active === key;
        const color = CATEGORY_COLOR_VAR[key];
        return (
          <button
            key={key}
            type="button"
            onClick={() => onSelect(key)}
            aria-pressed={isActive}
            className="pixel-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] uppercase border-2"
            style={{
              fontFamily: 'var(--font-label)',
              borderColor: color,
              backgroundColor: isActive ? color : 'var(--color-bg)',
              color: isActive ? 'var(--color-bg)' : color,
            }}
          >
            <span>{label}</span>
            {counts && <span>[{counts[key] ?? 0}]</span>}
          </button>
        );
      })}
    </div>
  );
}
