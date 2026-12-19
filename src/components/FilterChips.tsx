import type { Category } from '../types';
import { CATEGORIES } from '../types';

interface Props {
  active: Category | null;
  onSelect: (category: Category | null) => void;
  className?: string;
}

export function FilterChips({ active, onSelect, className }: Props) {
  return (
    <div className={`flex flex-wrap gap-2 ${className ?? ''}`}>
      <button
        type="button"
        onClick={() => onSelect(null)}
        className={`px-3 py-1.5 rounded-button text-sm font-medium transition ${active === null ? 'bg-accent text-accent-text' : 'text-muted hover:bg-accent/10'}`}
        aria-pressed={active === null}
      >
        All
      </button>
      {Object.entries(CATEGORIES).map(([key, label]) => (
        <button
          type="button"
          key={key}
          onClick={() => onSelect(key as Category)}
          className={`px-3 py-1.5 rounded-button text-sm font-medium transition ${active === key ? 'bg-accent text-accent-text' : 'text-muted hover:bg-accent/10'}`}
          aria-pressed={active === key}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
