import { useEffect, useState } from 'react';
import { useVisited } from '../contexts/VisitedContext';

const TOTAL_BLOCKS = 12;

export function ProgressBar() {
  const { visitedCount, totalCount } = useVisited();
  const [celebrating, setCelebrating] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [copied, setCopied] = useState(false);

  const level = Math.max(1, Math.ceil(visitedCount / 5));
  const ratio = totalCount === 0 ? 0 : visitedCount / totalCount;
  const filledBlocks = Math.round(ratio * TOTAL_BLOCKS);
  const allCleared = totalCount > 0 && visitedCount === totalCount;

  useEffect(() => {
    if (allCleared && !dismissed) {
      setCelebrating(true);
    } else if (!allCleared) {
      setCelebrating(false);
      setDismissed(false);
    }
  }, [allCleared, dismissed]);

  const handleShare = async () => {
    const text = `I cleared ${totalCount} Rewinds on All Rewinds ${window.location.origin}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard denial
    }
  };

  return (
    <>
      <div
        className="fixed bottom-0 left-0 right-0 z-40 border-t-4 border-border-bright bg-panel px-4 py-2.5"
        role="region"
        aria-label="XP progress HUD"
      >
        <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className="px-2 py-1 bg-yellow text-bg text-[11px] border-2 border-border-bright"
              style={{ fontFamily: 'var(--font-pixel)' }}
            >
              LVL {level}
            </span>

            <div
              className="flex items-center gap-1"
              role="progressbar"
              aria-valuenow={visitedCount}
              aria-valuemin={0}
              aria-valuemax={totalCount}
              aria-label={`${visitedCount} of ${totalCount} rewinds opened`}
            >
              {Array.from({ length: TOTAL_BLOCKS }, (_, i) => (
                <span
                  key={i}
                  className={`w-3 sm:w-4 h-4 border-2 border-border-bright ${
                    i < filledBlocks ? 'bg-green' : 'bg-bg'
                  }`}
                />
              ))}
            </div>
          </div>

          <span
            className="text-xs text-fg uppercase"
            style={{ fontFamily: 'var(--font-label)' }}
          >
            {visitedCount}/{totalCount} OPENED
          </span>
        </div>
      </div>

      {celebrating && (
        <div
          className="fixed inset-0 z-50 bg-bg/95 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="All Rewinds cleared celebration"
        >
          <div className="relative max-w-lg w-full border-4 border-yellow bg-panel p-8 text-center pixel-shadow-lg space-y-6">
            <div className="flex justify-center gap-2" aria-hidden="true">
              {['bg-magenta', 'bg-cyan', 'bg-yellow', 'bg-green', 'bg-orange'].map((c, i) => (
                <span key={i} className={`w-4 h-4 ${c} pixel-star`} style={{ animationDelay: `${i * 0.2}s` }} />
              ))}
            </div>

            <h2
              className="text-xl sm:text-2xl text-yellow leading-relaxed"
              style={{ fontFamily: 'var(--font-pixel)', textShadow: '4px 4px 0 #000' }}
            >
              ALL REWINDS CLEARED!
            </h2>

            <p className="text-sm text-secondary">
              You opened all {totalCount} Rewinds for 2026. Achievement unlocked.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleShare}
                className="pixel-btn px-4 py-2.5 bg-green text-bg border-2 border-border-bright text-xs"
                style={{ fontFamily: 'var(--font-pixel)' }}
              >
                {copied ? 'COPIED!' : 'SHARE SCORE ▶'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setCelebrating(false);
                  setDismissed(true);
                }}
                className="pixel-btn px-4 py-2.5 bg-panel-raised text-fg border-2 border-border-bright text-xs"
                style={{ fontFamily: 'var(--font-pixel)' }}
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
