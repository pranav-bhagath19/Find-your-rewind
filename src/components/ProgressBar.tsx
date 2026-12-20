import { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { useVisited } from '../contexts/VisitedContext';

export function ProgressBar() {
  const { visitedCount, totalCount, clearVisited } = useVisited();
  const [expanded, setExpanded] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [copied, setCopied] = useState(false);

  const ratio = totalCount === 0 ? 0 : visitedCount / totalCount;
  const allExplored = totalCount > 0 && visitedCount === totalCount;

  const r = 22;
  const circumference = 2 * Math.PI * r;
  const strokeDashoffset = circumference * (1 - ratio);

  useEffect(() => {
    if (allExplored && !dismissed) {
      setCelebrating(true);
    } else if (!allExplored) {
      setCelebrating(false);
      setDismissed(false);
    }
  }, [allExplored, dismissed]);

  const handleCopy = async () => {
    const text = `I explored all ${totalCount} Rewinds on All Rewinds ${window.location.origin}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <>
      <div
        className="fixed bottom-5 right-5 z-40"
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
        role="region"
        aria-label="Exploration progress"
      >
        {!expanded ? (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            aria-label={`${visitedCount} of ${totalCount} systems explored. Expand progress`}
            className="relative w-14 h-14 rounded-full glass-pill flex items-center justify-center transition-transform duration-150 hover:scale-105"
            style={{
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.16), 0 0 28px rgba(124, 92, 255, 0.35)',
            }}
          >
            <svg width="56" height="56" viewBox="0 0 56 56" className="absolute inset-0 -rotate-90" aria-hidden="true">
              <circle
                cx="28"
                cy="28"
                r={r}
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="3"
              />
              <circle
                cx="28"
                cy="28"
                r={r}
                fill="none"
                stroke={allExplored ? 'var(--color-px-green)' : 'var(--color-cyan)'}
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="transition-[stroke-dashoffset] duration-300"
              />
            </svg>
            <span className="text-xs font-semibold text-fg" style={{ fontFamily: 'var(--font-mono)' }}>
              {visitedCount}
            </span>
          </button>
        ) : (
          <div className="glass-card rounded-[28px] p-4 w-72 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-fg font-medium" style={{ fontFamily: 'var(--font-mono)' }}>
                {visitedCount} / {totalCount} systems explored
              </span>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="text-[11px] text-muted hover:text-fg"
                aria-label="Collapse progress"
              >
                ×
              </button>
            </div>

            <div
              className="flex items-center gap-[2px]"
              role="progressbar"
              aria-valuenow={visitedCount}
              aria-valuemin={0}
              aria-valuemax={totalCount}
              aria-label={`${visitedCount} of ${totalCount} systems explored`}
            >
              {Array.from({ length: totalCount }, (_, i) => (
                <span
                  key={i}
                  className={`flex-1 h-1.5 rounded-full transition-colors duration-200 ${
                    i < visitedCount ? 'bg-cyan' : 'bg-white/10'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-[11px] text-muted" style={{ fontFamily: 'var(--font-mono)' }}>
                {Math.round(ratio * 100)}% complete
              </span>
              <button
                type="button"
                onClick={clearVisited}
                disabled={visitedCount === 0}
                className="inline-flex items-center gap-1 rounded-full bg-white/5 hover:bg-white/10 px-2.5 py-1 text-[11px] text-secondary hover:text-fg disabled:opacity-40 transition-colors"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>
        )}
      </div>

      {celebrating && (
        <div
          className="fixed inset-0 z-50 bg-bg/85 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="All systems explored supernova celebration"
        >
          <div
            className="glass-card max-w-md w-full rounded-[32px] p-8 text-center space-y-5"
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 0%, rgba(62, 230, 255, 0.22), rgba(124, 92, 255, 0.16) 45%, transparent 75%)',
            }}
          >
            <h2
              className="text-lg sm:text-xl text-cyan tracking-wide"
              style={{ fontFamily: 'var(--font-hud)' }}
            >
              ALL SYSTEMS EXPLORED
            </h2>

            <p className="text-sm text-secondary">
              Supernova unlocked — you explored all {totalCount} Rewinds for 2026.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="rounded-full px-5 py-2 text-xs font-medium text-accent-text hover:opacity-90 transition-opacity"
                style={{ background: 'linear-gradient(135deg, var(--color-accent), var(--color-cyan))' }}
              >
                {copied ? 'Copied!' : 'Share'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setCelebrating(false);
                  setDismissed(true);
                }}
                className="rounded-full glass-pill px-5 py-2 text-xs font-medium text-secondary hover:text-fg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
