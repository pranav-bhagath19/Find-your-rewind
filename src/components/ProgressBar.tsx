import { useVisited } from '../contexts/VisitedContext';

export function ProgressBar() {
  const { visitedCount, totalCount } = useVisited();
  const percent = totalCount === 0 ? 0 : (visitedCount / totalCount) * 100;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-30 border-t border-border bg-bg/95 backdrop-blur-sm"
      style={{ fontFamily: 'var(--font-mono)' }}
    >
      <div className="max-w-[1240px] mx-auto px-4 py-2.5">
        <div className="flex items-center justify-between text-xs text-muted mb-1.5">
          <span>VISITED PROGRESS</span>
          <span className="text-fg">
            {visitedCount} of {totalCount}
          </span>
        </div>
        <div className="h-1.5 w-full rounded-progress bg-border overflow-hidden">
          <div
            className="h-full bg-accent transition-all duration-300"
            style={{ width: `${percent}%` }}
            role="progressbar"
            aria-valuenow={visitedCount}
            aria-valuemin={0}
            aria-valuemax={totalCount}
            aria-label={`Visited ${visitedCount} of ${totalCount} rewinds`}
          />
        </div>
      </div>
    </div>
  );
}
