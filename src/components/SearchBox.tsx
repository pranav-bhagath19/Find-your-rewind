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
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary"
        aria-hidden="true"
      />
      <input
        ref={ref}
        id={id}
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full pl-10 ${showShortcut ? 'pr-12' : 'pr-3.5'} py-2.5 rounded-input border border-border bg-panel/80 backdrop-blur-md text-sm text-fg placeholder:text-muted hover:border-border-hover focus:outline-none focus:border-accent focus:shadow-[0_0_0_3px_rgba(124,92,255,0.28)] transition-all duration-150`}
        aria-label="Search rewinds"
        spellCheck={false}
      />
      {showShortcut && (
        <kbd
          className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded-[4px] border border-border bg-surface-raised text-[11px] text-secondary"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          /
        </kbd>
      )}
    </div>
  );
});
