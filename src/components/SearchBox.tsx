import { Search } from 'lucide-react';

interface Props {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function SearchBox({ value, onChange, className }: Props) {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" aria-hidden="true" />
      <input
        type="search"
        placeholder="Search rewinds…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full pl-9 pr-3 py-2 rounded-button border border-border bg-bg focus:outline-none focus:ring-2 focus:ring-accent/50 transition ${className ?? ''}`}
        aria-label="Search rewinds"
        spellCheck={false}
      />
    </div>
  );
}
