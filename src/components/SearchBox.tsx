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
  { value, onChange, placeholder = 'Search rewinds…', showShortcut = false, className = '', id },
  ref
) {
  return (
    <div className={`relative ${className}`}>
      <Search
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted"
        aria-hidden="true"
      />
      <input
        ref={ref}
        id={id}
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full pl-10 ${showShortcut ? 'pr-16' : 'pr-3.5'} py-2.5 rounded-input border border-border bg-surface text-sm text-fg placeholder:text-muted hover:border-border-hover focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition duration-150`}
        aria-label="Search rewinds"
        spellCheck={false}
      />
      {showShortcut && (
        <kbd
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center gap-0.5 rounded-[5px] border border-border bg-surface-raised px-1.5 py-0.5 text-[11px] text-muted"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          /
        </kbd>
      )}
    </div>
  );
});
