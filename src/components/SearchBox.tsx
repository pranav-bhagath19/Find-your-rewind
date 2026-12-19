import { forwardRef } from 'react';
import { Search } from 'lucide-react';

interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  showShortcut?: boolean;
  className?: string;
  id?: string;
}

export const SearchBox = forwardRef<HTMLInputElement, Props>(function SearchBox(
  {
    value,
    onChange,
    placeholder = 'Search rewinds…',
    label,
    showShortcut = false,
    className = '',
    id,
  },
  ref
) {
  return (
    <div className={className}>
      {label && (
        <div
          className="flex items-center gap-2 mb-2 text-xs text-cyan uppercase"
          style={{ fontFamily: 'var(--font-label)' }}
        >
          <span>{label}</span>
          <span className="inline-block w-2 h-3 bg-cyan animate-pixel-blink" aria-hidden="true" />
        </div>
      )}
      <div className="relative">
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
          className={`w-full pl-10 ${showShortcut ? 'pr-14' : 'pr-3.5'} py-3 border-4 border-border-bright bg-bg text-sm text-fg placeholder:text-muted pixel-shadow focus:outline-none`}
          aria-label="Search rewinds"
          spellCheck={false}
        />
        {showShortcut && (
          <kbd
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 px-2 py-0.5 border-2 border-border bg-panel text-xs text-yellow"
            style={{ fontFamily: 'var(--font-label)' }}
          >
            /
          </kbd>
        )}
      </div>
    </div>
  );
});
