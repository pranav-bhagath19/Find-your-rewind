import { useMemo, useRef, useState } from 'react';
import { Check, ExternalLink } from 'lucide-react';
import type { Rewind } from '../types';
import { useVisited } from '../contexts/VisitedContext';
import { CategoryBadge } from './CategoryBadge';
import { LoginTag } from './LoginTag';
import { Logo } from './Logo';

interface Props {
  rewind: Rewind;
}

const DEAD_COLORS = [
  'var(--color-px-red)',
  'var(--color-px-blue)',
  'var(--color-px-white)',
  'var(--color-px-green)',
];

function getCardDeadPixels(id: string) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = id.charCodeAt(i) + ((hash << 5) - hash);
  }
  const positions = [
    { top: 6, right: 6 },
    { bottom: 6, left: 6 },
    { top: 6, left: 6 },
    { bottom: 6, right: 6 },
  ];
  const count = (Math.abs(hash) % 2) + 2; // 2 or 3 pixels
  return Array.from({ length: count }, (_, idx) => ({
    pos: positions[(Math.abs(hash) + idx) % positions.length],
    color: DEAD_COLORS[(Math.abs(hash >> (idx * 3)) + idx) % DEAD_COLORS.length],
  }));
}

function splitName(fullName: string): { company: string | null; title: string } {
  const idx = fullName.indexOf(' — ');
  if (idx === -1) return { company: null, title: fullName };
  return {
    company: fullName.slice(0, idx).trim(),
    title: fullName.slice(idx + 3).trim(),
  };
}

export function Card({ rewind }: Props) {
  const { toggleVisited, markVisited, isVisited } = useVisited();
  const checked = isVisited(rewind.id);
  const isPlaceholder = rewind.url === '#';
  const cardRef = useRef<HTMLElement>(null);
  const [spot, setSpot] = useState({ x: 0, y: 0, active: false });
  const [flashing, setFlashing] = useState(false);

  const deadPixels = useMemo(() => getCardDeadPixels(rewind.id), [rewind.id]);
  const { company, title } = useMemo(() => splitName(rewind.name), [rewind.name]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  };

  const triggerRepairFlash = () => {
    setFlashing(true);
    window.setTimeout(() => setFlashing(false), 400);
  };

  const handleToggle = () => {
    if (!checked) triggerRepairFlash();
    toggleVisited(rewind.id);
  };

  const handleOpen = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isPlaceholder) {
      e.preventDefault();
      return;
    }
    e.preventDefault();
    if (!checked) triggerRepairFlash();
    markVisited(rewind.id);
    window.open(rewind.url, '_blank', 'noopener,noreferrer');
  };

  return (
    <article
      id={`rewind-${rewind.id}`}
      ref={cardRef}
      tabIndex={0}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className="space-panel relative flex flex-col justify-between h-full rounded-card border border-border bg-panel p-5 transition-all duration-150 hover:-translate-y-1 hover:border-border-hover hover:bg-surface-raised"
    >
      {/* Cursor spotlight */}
      <div
        className="pointer-events-none absolute inset-0 rounded-card transition-opacity duration-200"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${spot.x}px ${spot.y}px, rgba(124, 92, 255, 0.14), transparent 70%)`,
        }}
        aria-hidden="true"
      />

      {/* Dead-pixel mechanic: 2-3 dead pixels when unvisited, steady green lit pixel when repaired */}
      {!checked ? (
        deadPixels.map((px, i) => (
          <span
            key={i}
            className="pointer-events-none absolute w-[2px] h-[2px]"
            style={{ ...px.pos, backgroundColor: px.color }}
            aria-hidden="true"
          />
        ))
      ) : (
        <span
          className={`pointer-events-none absolute top-2 right-2 w-[3px] h-[3px] bg-px-green ${
            flashing ? 'animate-pixel-repair' : ''
          }`}
          aria-hidden="true"
        />
      )}

      <div className="relative z-10 flex flex-col gap-3.5">
        {/* Top row: 64px Logo (never dimmed) + CategoryBadge */}
        <div className="flex items-start justify-between gap-3">
          <Logo url={rewind.url} name={rewind.name} logo={rewind.logo} category={rewind.category} size={64} />
          <div className="flex flex-col items-end gap-1.5">
            <CategoryBadge category={rewind.category} />
            {checked && (
              <span
                className="text-[10px] font-medium uppercase tracking-wider text-px-green"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                REPAIRED
              </span>
            )}
          </div>
        </div>

        {/* Title + tagline (dims by 10% when visited) */}
        <div className={checked ? 'opacity-90' : 'opacity-100'}>
          {company && (
            <div
              className="text-[11px] uppercase tracking-wider text-muted mb-0.5"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {company}
            </div>
          )}
          <h3 className="text-[18px] font-semibold text-fg leading-snug line-clamp-2 min-h-[2.75rem]" title={rewind.name}>
            {title}
          </h3>
          <p className="mt-1.5 text-sm text-secondary line-clamp-2 leading-relaxed min-h-[2.8rem]">
            {rewind.tagline}
          </p>
        </div>

        {/* Reserved meta row for alignment */}
        <div className={`min-h-[26px] flex items-center ${checked ? 'opacity-90' : 'opacity-100'}`}>
          {rewind.requiresLogin ? (
            <LoginTag />
          ) : (
            <span className="text-[11px] text-muted" style={{ fontFamily: 'var(--font-mono)' }}>
              Open access
            </span>
          )}
        </div>
      </div>

      {/* Footer row: 22px checkbox + 40px Open Rewind button */}
      <div className="relative z-10 mt-5 pt-4 border-t border-border flex items-center justify-between gap-3">
        <button
          type="button"
          role="checkbox"
          aria-checked={checked}
          aria-label={`Mark "${rewind.name}" as visited`}
          onClick={handleToggle}
          className="inline-flex items-center gap-2.5 text-xs font-medium text-secondary hover:text-fg transition-colors duration-150"
        >
          <span
            className={`flex items-center justify-center w-[22px] h-[22px] rounded-[5px] border-2 transition-colors duration-150 ${
              checked
                ? 'bg-accent border-accent text-accent-text'
                : 'border-accent/70 bg-bg hover:border-accent'
            }`}
          >
            {checked && <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />}
          </span>
          <span>Visited</span>
        </button>

        <a
          href={rewind.url}
          target={isPlaceholder ? undefined : '_blank'}
          rel={isPlaceholder ? undefined : 'noopener noreferrer'}
          onClick={handleOpen}
          aria-disabled={isPlaceholder}
          aria-label={isPlaceholder ? `"${rewind.name}" placeholder link` : `Open "${rewind.name}" in a new tab`}
          className={`inline-flex items-center justify-center gap-1.5 h-10 rounded-button px-3.5 text-xs font-medium transition-colors duration-150 ${
            isPlaceholder
              ? 'border border-border bg-bg text-muted cursor-not-allowed opacity-60'
              : 'bg-accent text-accent-text hover:bg-accent-hover'
          }`}
        >
          Open Rewind
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
