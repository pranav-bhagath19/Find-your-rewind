import { useEffect, useState } from 'react';
import { useVisited } from '../contexts/VisitedContext';

export function ProgressBar() {
  const { visitedCount, totalCount } = useVisited();
  const [celebrating, setCelebrating] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [copied, setCopied] = useState(false);

  const ratio = totalCount === 0 ? 0 : visitedCount / totalCount;
  const allRepaired = totalCount > 0 && visitedCount === totalCount;

  const r = 9;
  const circumference = 2 * Math.PI * r;
  const strokeDashoffset = circumference * (1 - ratio);

  useEffect(() => {
    if (allRepaired && !dismissed) {
      setCelebrating(true);
    } else if (!allRepaired) {
      setCelebrating(false);
      setDismissed(false);
    }
  }, [allRepaired, dismissed]);

  const handleCopy = async () => {
    const text = `I repaired all ${totalCount} Rewinds ${window.location.origin}`;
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
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-24px)]"
        role="region"
        aria-label="Repair progress HUD"
      >
        <div
          className={`flex items-center gap-3 rounded-badge border px-3.5 py-2 backdrop-blur-md shadow-xl transition-colors duration-200 ${
            allRepaired
              ? 'border-px-green/70 bg-panel/95'
              : 'border-border-hover bg-panel/90'
          }`}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" className="-rotate-90 shrink-0" aria-hidden="true">
            <circle
              cx="11"
              cy="11"
              r={r}
              fill="none"
              stroke="rgba(160,170,255,0.18)"
              strokeWidth="2.5"
            />
            <circle
              cx="11"
              cy="11"
              r={r}
              fill="none"
              stroke={allRepaired ? 'var(--color-px-green)' : 'var(--color-accent)'}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-[stroke-dashoffset] duration-300"
            />
          </svg>

          <div className="flex flex-col gap-1 min-w-0">
            <div className="flex items-center justify-between gap-3">
              <span
                className="text-[11px] text-fg whitespace-nowrap"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {visitedCount} / {totalCount} repaired
              </span>
              {allRepaired && (
                <span
                  className="text-[10px] text-px-green uppercase"
                  style={{ fontFamily: 'var(--font-hud)' }}
                >
                  100%
                </span>
              )}
            </div>

            {/* Segmented bar: one segment per Rewind */}
            <div
              className="hidden sm:flex items-center gap-[2px]"
              role="progressbar"
              aria-valuenow={visitedCount}
              aria-valuemin={0}
              aria-valuemax={totalCount}
              aria-label={`${visitedCount} of ${totalCount} rewinds repaired`}
            >
              {Array.from({ length: totalCount }, (_, i) => (
                <span
                  key={i}
                  className={`w-[5px] h-1.5 transition-colors duration-200 ${
                    i < visitedCount ? 'bg-px-green' : 'bg-surface-raised'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {celebrating && (
        <div
          className="fixed inset-0 z-50 bg-bg/90 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="All pixels repaired celebration"
        >
          <div className="max-w-md w-full rounded-card border border-px-green/60 bg-panel p-7 text-center space-y-5 shadow-2xl space-panel">
            <div className="flex justify-center gap-2" aria-hidden="true">
              {['bg-px-red', 'bg-px-green', 'bg-px-blue', 'bg-px-white', 'bg-cyan', 'bg-accent'].map((c, i) => (
                <span key={i} className={`w-2.5 h-2.5 ${c} dead-px-flicker`} style={{ animationDelay: `${i * 0.25}s` }} />
              ))}
            </div>

            <h2
              className="text-lg sm:text-xl text-px-green tracking-wide"
              style={{ fontFamily: 'var(--font-hud)' }}
            >
              ALL PIXELS REPAIRED
            </h2>

            <p className="text-sm text-secondary">
              You repaired all {totalCount} Rewinds for 2026. Every dead pixel is back online.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="rounded-button bg-accent px-4 py-2 text-xs font-medium text-accent-text hover:bg-accent-hover transition-colors"
              >
                {copied ? 'Copied!' : 'Share result'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setCelebrating(false);
                  setDismissed(true);
                }}
                className="rounded-button border border-border bg-bg px-4 py-2 text-xs font-medium text-secondary hover:text-fg hover:border-border-hover transition-colors"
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
