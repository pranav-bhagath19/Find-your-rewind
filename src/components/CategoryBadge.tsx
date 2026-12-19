import { CATEGORY_COLOR_VAR } from '../lib/categoryColors';
import { CATEGORIES, type Category } from '../types';

interface Props {
  category: Category;
}

export function CategoryBadge({ category }: Props) {
  const color = CATEGORY_COLOR_VAR[category];
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider border-2"
      style={{
        fontFamily: 'var(--font-label)',
        borderColor: color,
        color,
        backgroundColor: 'var(--color-bg)',
      }}
      aria-label={`Category: ${CATEGORIES[category]}`}
    >
      {CATEGORIES[category]}
    </span>
  );
}
