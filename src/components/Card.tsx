import { useState } from 'react';
import type { Rewind } from '../types';
import { CATEGORY_COLOR_VAR } from '../lib/categoryColors';
import { useVisited } from '../contexts/VisitedContext';
import { useArcade } from '../contexts/ArcadeContext';
import { playCheckBlip, playOpenBlip } from '../lib/sound';
import { CategoryBadge } from './CategoryBadge';
import { LoginTag } from './LoginTag';
import { Logo } from './Logo';

interface Props {
  rewind: Rewind;
}

export function Card({ rewind }: Props) {
  const { toggleVisited, isVisited } = useVisited();
  const { soundOn } = useArcade();
  const checked = isVisited(rewind.id);
  const isPlaceholder = rewind.url === '#';
  const accentColor = CATEGORY_COLOR_VAR[rewind.category];
  const [burst, setBurst] = useState(false);

  const handleToggle = () => {
    if (!checked) {
      setBurst(true);
      window.setTimeout(() => setBurst(false), 320);
    }
    if (soundOn) playCheckBlip();
    toggleVisited(rewind.id);
  };

  const handleOpen = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isPlaceholder) {
      e.preventDefault();
      return;
    }
    e.preventDefault();
    if (soundOn) playOpenBlip();
    window.open(rewind.url, '_blank', 'noopener,noreferrer');
  };

  return (
    <article
      tabIndex={0}
      className="group relative flex flex-col justify-between h-full bg-panel-raised border-4 p-5 transition-transform duration-100 hover:-translate-y-1 pixel-shadow hover:pixel-shadow-lg"
      style={{ borderColor: accentColor }}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <Logo url={rewind.url} name={rewind.name} logo={rewind.logo} category={rewind.category} size={64} />
          <div className="flex flex-col items-end gap-1.5">
            <CategoryBadge category={rewind.category} />
            {checked && (
              <span
                className="px-2 py-0.5 text-[10px] font-bold uppercase bg-green text-bg border-2 border-border-bright"
                style={{ fontFamily: 'var(--font-label)' }}
              >
                CLEARED
              </span>
            )}
          </div>
        </div>

        <div className={checked ? 'opacity-65' : 'opacity-100'}>
          <h3 className="text-[18px] font-bold text-fg leading-snug line-clamp-1" title={rewind.name}>
            {rewind.name}
          </h3>
          <p className="mt-1.5 text-sm text-secondary line-clamp-2 leading-relaxed">
            {rewind.tagline}
          </p>
        </div>

        {rewind.requiresLogin && (
          <div className={checked ? 'opacity-65' : 'opacity-100'}>
            <LoginTag />
          </div>
        )}
      </div>

      <div className="mt-5 pt-4 border-t-2 border-border flex items-center justify-between gap-3">
        <button
          type="button"
          role="checkbox"
          aria-checked={checked}
          aria-label={`Mark "${rewind.name}" as visited`}
          onClick={handleToggle}
          className="relative inline-flex items-center gap-2.5 text-xs font-medium text-secondary hover:text-fg transition-colors duration-100"
        >
          <span
            className="relative flex items-center justify-center w-5 h-5 border-2 border-border-bright"
            style={{ backgroundColor: checked ? accentColor : 'var(--color-bg)' }}
          >
            {checked && (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M2 6h2v2h2V6h2V4h2V2H8v2H6v2H4V4H2v2z" fill="var(--color-bg)" />
              </svg>
            )}
            {burst && (
              <span
                className="pointer-events-none absolute -inset-2 border-2 border-yellow animate-ping"
                aria-hidden="true"
              />
            )}
          </span>
          <span style={{ fontFamily: 'var(--font-label)' }} className="text-[11px] uppercase">
            {checked ? 'Cleared' : 'Tick off'}
          </span>
        </button>

        <a
          href={rewind.url}
          target={isPlaceholder ? undefined : '_blank'}
          rel={isPlaceholder ? undefined : 'noopener noreferrer'}
          onClick={handleOpen}
          aria-disabled={isPlaceholder}
          aria-label={isPlaceholder ? `"${rewind.name}" placeholder link` : `Open "${rewind.name}" in a new tab`}
          className={`pixel-btn inline-flex items-center gap-1.5 px-3 py-2 text-[11px] border-2 ${
            isPlaceholder
              ? 'border-border bg-panel text-muted cursor-not-allowed'
              : 'border-border-bright text-bg font-bold'
          }`}
          style={{
            fontFamily: 'var(--font-pixel)',
            backgroundColor: isPlaceholder ? undefined : accentColor,
          }}
        >
          OPEN ▶
        </a>
      </div>
    </article>
  );
}
