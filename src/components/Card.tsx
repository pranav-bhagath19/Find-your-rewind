import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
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
      className={`group relative flex flex-col justify-between h-full rounded-card border border-border bg-surface-raised p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent`}
    >
      {/* Cursor-following spotlight glow */}
      <div
        className="pointer-events-none absolute inset-0 rounded-card transition-opacity duration-200"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${spot.x}px ${spot.y}px, rgba(139, 92, 246, 0.12), transparent 70%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <Logo url={rewind.url} name={rewind.name} logo={rewind.logo} size={56} />
          <div className="flex flex-col items-end gap-1.5">
            <CategoryBadge category={rewind.category} />
            {checked && (
              <span
                className="text-[11px] font-medium text-accent"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                Opened
              </span>
            )}
          </div>
        </div>

        <div className={`transition-opacity duration-200 ${checked ? 'opacity-70' : 'opacity-100'}`}>
          <h3 className="text-[18px] font-semibold leading-snug text-fg line-clamp-1" title={rewind.name}>
            {rewind.name}
          </h3>
          <p className="mt-1.5 text-sm text-secondary line-clamp-2 leading-relaxed">
            {rewind.tagline}
          </p>
        </div>

        {rewind.requiresLogin && (
          <div className={checked ? 'opacity-70' : 'opacity-100'}>
            <LoginTag />
          </div>
        )}
      </div>

      <div className="relative z-10 mt-5 pt-4 border-t border-border flex items-center justify-between gap-3">
        <button
          type="button"
          role="checkbox"
          aria-checked={checked}
          aria-label={`Mark "${rewind.name}" as visited`}
          onClick={() => toggleVisited(rewind.id)}
          className="inline-flex items-center gap-2 rounded-button px-2.5 py-1.5 text-xs font-medium text-secondary hover:text-fg hover:bg-surface transition duration-150"
        >
          <span
            className={`flex items-center justify-center w-4 h-4 rounded-[4px] border transition-colors duration-150 ${
              checked
                ? 'bg-accent border-accent text-accent-text'
                : 'border-border-hover bg-surface'
            }`}
          >
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <motion.path
                d="M2.5 6.2L5 8.7L9.5 3.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={false}
                animate={{ pathLength: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
                transition={{ duration: 0.18 }}
              />
            </svg>
          </span>
          <span>{checked ? 'Visited' : 'Mark visited'}</span>
        </button>

        <a
          href={rewind.url}
          target={isPlaceholder ? undefined : '_blank'}
          rel={isPlaceholder ? undefined : 'noopener noreferrer'}
          onClick={handleOpen}
          aria-disabled={isPlaceholder}
          aria-label={
            isPlaceholder
              ? `"${rewind.name}" placeholder link`
              : `Open "${rewind.name}" in a new tab`
          }
          className={`inline-flex items-center gap-1 rounded-button px-3 py-1.5 text-xs font-medium transition duration-150 ${
            isPlaceholder
              ? 'border border-border bg-surface text-muted opacity-60 cursor-not-allowed'
              : 'bg-accent text-accent-text hover:bg-accent-hover'
          }`}
        >
          Open Rewind <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}
