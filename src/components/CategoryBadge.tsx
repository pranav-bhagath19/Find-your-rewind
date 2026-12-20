import { CATEGORIES, type Category } from '../types';
import { CATEGORY_COLOR_VAR } from '../lib/categoryColors';

export function CategoryBadge({ category }: { category: Category }) {
  const label = CATEGORIES[category];
  const color = CATEGORY_COLOR_VAR[category];
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink"
      style={{
        fontFamily: 'var(--font-mono)',
        backgroundColor: color,
      }}
    >
      {label}
    </span>
  );
}
