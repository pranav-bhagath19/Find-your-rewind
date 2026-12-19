import { useRef, useState } from 'react';
import { Check, ExternalLink } from 'lucide-react';
import type { Rewind } from '../types';
import { useVisited } from '../contexts/VisitedContext';
import { CategoryBadge } from './CategoryBadge';
import { LoginTag } from './LoginTag';
import { Logo } from './Logo';

interface Props {
  rewind: Rewind;
}

export function Card({ rewind }: Props) {
  const { toggleVisited, isVisited } = useVisited();
  const checked = isVisited(rewind.id);
  const isPlaceholder = rewind.url === '#';
  const cardRef = useRef<HTMLElement>(null);
  const [spot, setSpot] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  };

  const handleOpen = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isPlaceholder) {
      e.preventDefault();
      return;
    }
    e.preventDefault();
    window.open(rewind.url, '_blank', 'noopener,noreferrer');
  };

  return (
    <article
      ref={cardRef}
      tabIndex={0}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className="space-card relative flex flex-col justify-between h-full rounded-card border border-border bg-surface p-5 transition-colors duration-150 hover:border-border-hover hover:bg-surface-raised"
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-card transition-opacity duration-200"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${spot.x}px ${spot.y}px, rgba(129, 140, 248, 0.1), transparent 70%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col gap-3.5">
        <div className="flex items-start justify-between gap-3">
          <Logo url={rewind.url} name={rewind.name} logo={rewind.logo} category={rewind.category} size={48} />
          <div className="flex flex-col items-end gap-1.5">
            <CategoryBadge category={rewind.category} />
            {checked && (
              <span
                className="text-[11px] font-medium text-success"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                visited
              </span>
            )}
          </div>
        </div>

        <div className={checked ? 'opacity-70' : 'opacity-100'}>
          <h3 className="text-[16px] font-semibold text-fg leading-snug line-clamp-1" title={rewind.name}>
            {rewind.name}
          </h3>
          <p className="mt-1 text-sm text-secondary line-clamp-2 leading-relaxed">
            {rewind.tagline}
          </p>
        </div>

        {rewind.requiresLogin && (
          <div className={checked ? 'opacity-70' : 'opacity-100'}>
            <LoginTag />
          </div>
        )}
      </div>

      <div className="relative z-10 mt-5 pt-3.5 border-t border-border flex items-center justify-between gap-3">
        <button
          type="button"
          role="checkbox"
          aria-checked={checked}
          aria-label={`Mark "${rewind.name}" as visited`}
          onClick={() => toggleVisited(rewind.id)}
          className="inline-flex items-center gap-2 text-xs font-medium text-secondary hover:text-fg transition-colors duration-150"
        >
          <span
            className={`flex items-center justify-center w-4 h-4 rounded-[4px] border transition-colors duration-150 ${
              checked
                ? 'bg-success border-success text-bg'
                : 'border-border-hover bg-bg'
            }`}
          >
            {checked && <Check className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />}
          </span>
          <span>{checked ? 'Visited' : 'Mark visited'}</span>
        </button>

        <a
          href={rewind.url}
          target={isPlaceholder ? undefined : '_blank'}
          rel={isPlaceholder ? undefined : 'noopener noreferrer'}
          onClick={handleOpen}
          aria-disabled={isPlaceholder}
          aria-label={isPlaceholder ? `"${rewind.name}" placeholder link` : `Open "${rewind.name}" in a new tab`}
          className={`inline-flex items-center gap-1.5 rounded-button px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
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
