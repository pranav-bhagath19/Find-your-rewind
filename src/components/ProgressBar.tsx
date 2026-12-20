import { useEffect, useState } from 'react';
import { ChevronUp, RotateCcw, Share2, X } from 'lucide-react';
import { useVisited } from '../contexts/VisitedContext';

const DEAD_PIXELS_KEY = 'all-rewinds-dead-pixels-poster';

export function ProgressBar() {
  const { visitedCount, totalCount, clearVisited } = useVisited();
  const [expanded, setExpanded] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [copied, setCopied] = useState(false);

  const [deadPixelsFound, setDeadPixelsFound] = useState<number>(0);

  useEffect(() => {
    const readCount = () => {
      try {
        const raw = localStorage.getItem(DEAD_PIXELS_KEY);
        setDeadPixelsFound(raw ? (JSON.parse(raw) as unknown[]).length : 0);
      } catch {
        setDeadPixelsFound(0);
      }
    };
    readCount();
    const id = setInterval(readCount, 1200);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (totalCount > 0 && visitedCount === totalCount) {
      setCelebrating(true);
    }
  }, [visitedCount, totalCount]);

  const handleShare = async () => {
    const text = `I repaired all ${totalCount} Rewinds on ${window.location.origin}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <>
      {/* Expandable drawer above bottom HUD */}
      {expanded && (
        <div
          className="fixed bottom-11 left-4 z-50 panel bg-surface p-4 w-72 shadow-[4px_4px_0_#07080A]"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          <div className="flex items-center justify-between border-b border-line pb-2 mb-3">
            <span className="text-xs font-bold text-fg uppercase">HUD // STATUS</span>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Close HUD panel"
              className="text-muted hover:text-fg cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-muted mb-3">
            {visitedCount} of {totalCount} Rewinds repaired locally.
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
            RESET PROGRESS
          </button>
        </div>
      )}

      {/* Fixed bottom status strip (solid ink, mono) */}
      <div
        className="fixed bottom-0 inset-x-0 z-40 bg-ink border-t border-line h-10 px-4 sm:px-6 flex items-center justify-between gap-4 text-[11px]"
        style={{ fontFamily: 'var(--font-mono)' }}
        role="region"
        aria-label="Rewind progress HUD"
      >
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-1.5 text-fg hover:text-accent font-semibold uppercase tracking-wider shrink-0 cursor-pointer"
            aria-expanded={expanded}
          >
            <span>
              [ {String(visitedCount).padStart(2, '0')}/{String(totalCount).padStart(2, '0')} REPAIRED ]
            </span>
            <ChevronUp className={`w-3.5 h-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`} />
          </button>

          {/* Segmented bar (1 segment per Rewind) */}
          <div className="hidden sm:flex items-center gap-[2px]" aria-hidden="true">
            {Array.from({ length: totalCount }, (_, i) => (
              <span
                key={i}
                className={`w-1.5 h-3 ${
                  i < visitedCount ? 'bg-accent' : 'bg-raised border border-line'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 shrink-0 text-muted uppercase tracking-wider">
          <span className="hidden md:inline">DEAD PIXELS {deadPixelsFound}/8</span>
          <span className="text-fg">/ SEARCH</span>
        </div>
      </div>

      {/* 100% Full-screen Poster Celebration */}
      {celebrating && (
        <div
          className="fixed inset-0 z-50 bg-ink/95 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="All pixels repaired"
        >
          <div className="panel bg-surface max-w-md w-full p-6 sm:p-8 text-center">
            <div className="hazard-stripes h-4 w-full mb-6" aria-hidden="true" />
            <div className="flex justify-center gap-2 mb-4" aria-hidden="true">
              <span className="w-2.5 h-2.5 bg-px-green" />
              <span className="w-2.5 h-2.5 bg-accent" />
              <span className="w-2.5 h-2.5 bg-px-red" />
              <span className="w-2.5 h-2.5 bg-px-blue" />
            </div>
            <h2
              className="text-3xl sm:text-4xl font-extrabold text-fg uppercase mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              ALL PIXELS REPAIRED
            </h2>
            <p className="text-sm text-muted mb-6" style={{ fontFamily: 'var(--font-mono)' }}>
              {totalCount}/{totalCount} REWINDS EXPLORED
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleShare}
                className="btn-poster btn-poster-accent inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider cursor-pointer"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                {copied ? 'COPIED TO CLIPBOARD' : 'SHARE RESULT'}
              </button>
              <button
                type="button"
                onClick={() => setCelebrating(false)}
                className="btn-poster border border-line-strong bg-ink px-5 py-2.5 text-xs text-fg uppercase tracking-wider cursor-pointer"
                style={{ fontFamily: 'var(--font-mono)' }}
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
