import { useNavigate } from 'react-router-dom';
import type { Category } from '../types';
import { CATEGORIES } from '../types';

interface Props {
  active: Category | null;
  onSelect: (category: Category | null) => void;
  className?: string;
}

export function FilterChips({ active, onSelect, className }: Props) {
  const navigate = useNavigate();

  const handleSelect = (category: Category | null) => {
    onSelect(category);
    navigate(category ? `/c/${category}` : '/');
  };

  return (
    <div className={`flex flex-wrap gap-2 ${className ?? ''}`}>
      <button
        onClick={() => handleSelect(null)}
        className={`px-3 py-1.5 rounded-button text-sm font-medium transition ${active === null ? 'bg-accent text-accent-text' : 'text-muted hover:bg-accent/10'}`}
        aria-pressed={active === null}
      >
        All
      </button>
      {Object.entries(CATEGORIES).map(([key, label]) => (
        <button
          key={key}
          onClick={() => handleSelect(key as Category)}
          className={`px-3 py-1.5 rounded-button text-sm font-medium transition ${active === key ? 'bg-accent text-accent-text' : 'text-muted hover:bg-accent/10'}`}
          aria-pressed={active === key}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
