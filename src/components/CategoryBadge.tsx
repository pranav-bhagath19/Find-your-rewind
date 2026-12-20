import { CATEGORY_COLOR_VAR } from '../lib/categoryColors';
import { CATEGORIES, type Category } from '../types';

interface Props {
  category: Category;
}

export function CategoryBadge({ category }: Props) {
  const color = CATEGORY_COLOR_VAR[category];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium text-secondary"
      style={{
        fontFamily: 'var(--font-mono)',
        background: `color-mix(in srgb, ${color} 10%, rgba(11,13,28,0.6))`,
      }}
      aria-label={`Category: ${CATEGORIES[category]}`}
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{ backgroundColor: color }}
        aria-hidden="true"
      />
      {CATEGORIES[category]}
    </span>
  );
}
