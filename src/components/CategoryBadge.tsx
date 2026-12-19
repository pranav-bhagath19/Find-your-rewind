import type { Category } from '../types';

interface Props {
  category: Category;
}

export function CategoryBadge({ category }: Props) {
  return (
    <span
      className="inline-flex items-center rounded-badge border border-border px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider"
      aria-label={`Category: ${category}`}
    >
      {category}
    </span>
  );
}
