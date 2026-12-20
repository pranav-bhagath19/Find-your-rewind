import { forwardRef, useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  showShortcut?: boolean;
  id?: string;
}

export const SearchBox = forwardRef<HTMLInputElement, SearchBoxProps>(function SearchBox(
  { value, onChange, placeholder = 'Search tools, wrapped, or year-in-review…', showShortcut = true, id = 'search-input' },
  ref,
) {
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!showShortcut) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditable =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;

      if ((e.key === '/' && !isEditable) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        const el = document.getElementById(id) as HTMLInputElement | null;
        el?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [id, showShortcut]);

  return (
    <div className="panel panel-interactive relative flex items-center bg-surface px-3.5 py-2.5">
      <label htmlFor={id} className="sr-only">
        Search Rewinds
      </label>

      <span
        className="shrink-0 mr-2.5 text-xs font-semibold text-accent select-none uppercase tracking-wider"
        style={{ fontFamily: 'var(--font-mono)' }}
        aria-hidden="true"
      >
        QUERY ▸
      </span>

      <div className="relative flex-1 flex items-center min-w-0">
        <input
          ref={ref}
          id={id}
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm sm:text-base text-fg placeholder:text-muted focus:outline-none min-w-0"
          style={{ fontFamily: 'var(--font-mono)' }}
        />
        {!value && !focused && (
          <span
            className="hidden sm:inline-block w-2 h-4 bg-accent animate-block-blink ml-1 shrink-0"
            aria-hidden="true"
          />
        )}
      </div>

      {value ? (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="ml-2 p-1 text-muted hover:text-fg transition-colors"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      ) : showShortcut ? (
        <kbd
          className="ml-2 hidden sm:inline-flex items-center px-1.5 py-0.5 border border-line text-[11px] text-muted bg-ink"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          /
        </kbd>
      ) : null}
    </div>
  );
});
