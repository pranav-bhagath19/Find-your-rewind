import { CATEGORIES, type Category } from '../types';

interface Props {
  category: Category;
}

export function CategoryBadge({ category }: Props) {
  return (
    <span
      className="inline-flex items-center rounded-chip border border-border bg-surface px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-secondary"
      style={{ fontFamily: 'var(--font-mono)' }}
      aria-label={`Category: ${CATEGORIES[category]}`}
    >
      {CATEGORIES[category]}
    </span>
  );
}
