import { useVisited } from '../contexts/VisitedContext';

export function ProgressBar() {
  const { visitedCount, totalCount } = useVisited();
  const percent = totalCount === 0 ? 0 : Math.round((visitedCount / totalCount) * 100);

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-surface/90 backdrop-blur-md px-4 py-2.5"
      role="region"
      aria-label="Visited progress"
    >
      <div className="max-w-[1200px] mx-auto flex items-center gap-4">
        <span
          className="text-xs text-secondary shrink-0"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          telemetry: <strong className="text-fg font-medium">{visitedCount}</strong> / {totalCount} opened
        </span>

        <div
          className="flex-1 h-1.5 rounded-badge bg-bg border border-border overflow-hidden"
          role="progressbar"
          aria-valuenow={visitedCount}
          aria-valuemin={0}
          aria-valuemax={totalCount}
          aria-label={`${visitedCount} of ${totalCount} rewinds opened`}
        >
          <div
            className="h-full bg-accent-hover transition-all duration-300"
            style={{ width: `${percent}%` }}
          />
        </div>

        <span
          className="text-xs text-muted shrink-0"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {percent}%
        </span>
      </div>
    </div>
  );
}
