import { useVisited } from '../contexts/VisitedContext';

export function ProgressBar() {
  const { visitedCount, totalCount } = useVisited();
  const percent = totalCount === 0 ? 0 : (visitedCount / totalCount) * 100;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-border bg-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-2 px-2 text-xs font-medium">
          <span>Visited</span>
          <span>{visitedCount} of {totalCount}</span>
        </div>
        <div className="h-2 w-full rounded-progress bg-border overflow-hidden">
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
