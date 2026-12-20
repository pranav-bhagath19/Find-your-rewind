import { forwardRef } from 'react';
import { Search } from 'lucide-react';

interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  showShortcut?: boolean;
  className?: string;
  id?: string;
}

export const SearchBox = forwardRef<HTMLInputElement, Props>(function SearchBox(
  {
    value,
    onChange,
    placeholder = 'Search rewinds…',
    showShortcut = false,
    className = '',
    id,
  },
  ref
) {
  return (
    <div className={`relative ${className}`}>
      <Search
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary"
        aria-hidden="true"
      />
      <input
        ref={ref}
        id={id}
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full pl-11 ${showShortcut ? 'pr-14' : 'pr-4'} py-3 rounded-full glass-pill text-sm text-fg placeholder:text-muted focus:outline-none focus:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_0_0_2px_rgba(124,92,255,0.65),0_0_28px_rgba(124,92,255,0.3)] transition-all duration-150`}
        aria-label="Search rewinds"
        spellCheck={false}
      />
      {showShortcut && (
        <kbd
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 px-2 py-0.5 rounded-full bg-surface-raised/90 text-[11px] text-secondary"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          /
        </kbd>
      )}
    </div>
  );
});
