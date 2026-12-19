import { CATEGORY_COLOR_VAR } from '../lib/categoryColors';
import { CATEGORIES, type Category } from '../types';

interface Props {
  category: Category;
}

export function CategoryBadge({ category }: Props) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-badge border border-border bg-bg px-2.5 py-0.5 text-[11px] font-medium text-secondary"
      style={{ fontFamily: 'var(--font-mono)' }}
      aria-label={`Category: ${CATEGORIES[category]}`}
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{ backgroundColor: CATEGORY_COLOR_VAR[category] }}
        aria-hidden="true"
      />
      {CATEGORIES[category]}
    </span>
  );
}
