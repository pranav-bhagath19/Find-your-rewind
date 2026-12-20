import { useState } from 'react';
import { ChevronUp, RotateCcw, X } from 'lucide-react';
import { useVisited } from '../contexts/VisitedContext';

export function ProgressBar() {
  const { visitedCount, totalCount, clearVisited } = useVisited();
  const [expanded, setExpanded] = useState(false);

  const pct = totalCount > 0 ? Math.min(100, Math.round((visitedCount / totalCount) * 100)) : 0;

  return (
    <>
      {expanded && (
        <div
          className="fixed bottom-11 left-4 z-50 panel bg-surface p-4 w-64 shadow-[4px_4px_0_#07080A]"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          <div className="flex items-center justify-between border-b border-line pb-2 mb-3">
            <span className="text-xs font-bold text-fg uppercase">VISITED LOG</span>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Close visited panel"
              className="text-muted hover:text-fg cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-muted mb-3">
            {visitedCount} visited, saved locally in this browser.
          </p>
          <button
            type="button"
            onClick={() => {
              clearVisited();
              setExpanded(false);
            }}
            className="w-full inline-flex items-center justify-center gap-2 border border-line-strong bg-ink px-3 py-2 text-xs text-fg hover:border-accent hover:text-accent uppercase tracking-wider cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            RESET VISITED
          </button>
        </div>
      )}

      <div
        className="fixed bottom-0 inset-x-0 z-40 bg-ink border-t border-line h-10 px-4 sm:px-6 flex items-center justify-between gap-4 text-[11px]"
        style={{ fontFamily: 'var(--font-mono)' }}
        role="region"
        aria-label="Visited progress"
      >
        <div className="flex items-center gap-3 min-w-0 flex-1 max-w-md">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-1.5 text-fg hover:text-accent font-semibold uppercase tracking-wider shrink-0 cursor-pointer"
            aria-expanded={expanded}
          >
            <span>VISITED {visitedCount}</span>
            <ChevronUp className={`w-3.5 h-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`} />
          </button>

          {/* Thin continuous bar with no number labels */}
          <div className="flex-1 h-1.5 bg-raised border border-line overflow-hidden" aria-hidden="true">
            <div
              className="h-full bg-accent transition-[width] duration-200"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-4 shrink-0 text-muted uppercase tracking-wider">
          <span className="text-fg">/ SEARCH</span>
        </div>
      </div>
    </>
  );
}
