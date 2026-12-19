import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useVisited } from '../contexts/VisitedContext';

export function ProgressBar() {
  const { visitedCount, totalCount } = useVisited();
  const ratio = totalCount === 0 ? 0 : visitedCount / totalCount;
  const percent = Math.round(ratio * 100);
  const completed = totalCount > 0 && visitedCount === totalCount;

  const r = 10;
  const circumference = 2 * Math.PI * r;
  const strokeDashoffset = circumference * (1 - ratio);

  return (
    <div
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40"
      role="region"
      aria-label="Visited progress"
    >
      <motion.div
        animate={completed ? { scale: [1, 1.04, 1] } : { scale: 1 }}
        transition={{ duration: 0.4 }}
        className={`flex items-center gap-3 rounded-chip border px-4 py-2 backdrop-blur-md transition-colors duration-200 ${
          completed
            ? 'border-accent bg-surface-raised shadow-[0_0_24px_rgba(139,92,246,0.35)]'
            : 'border-border bg-surface/90'
        }`}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" className="-rotate-90 shrink-0" aria-hidden="true">
          <circle
            cx="12"
            cy="12"
            r={r}
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="2.5"
          />
          <circle
            cx="12"
            cy="12"
            r={r}
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-[stroke-dashoffset] duration-300"
          />
        </svg>

        <div className="flex flex-col gap-1 min-w-[128px]">
          <div
            className="flex items-center justify-between gap-2 text-xs text-fg"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <span>
              {visitedCount} / {totalCount} opened
            </span>
            {completed && (
              <span className="inline-flex items-center gap-1 text-accent">
                <Sparkles className="w-3 h-3" aria-hidden="true" />
                Done
              </span>
            )}
          </div>
          <div
            className="h-1 w-full rounded-chip bg-surface-raised overflow-hidden"
            role="progressbar"
            aria-valuenow={visitedCount}
            aria-valuemin={0}
            aria-valuemax={totalCount}
            aria-label={`${visitedCount} of ${totalCount} rewinds opened`}
          >
            <div
              className="h-full bg-accent transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
