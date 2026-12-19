import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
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
  const [checkedLocal, setCheckedLocal] = useState(checked);

  const handleToggle = () => {
    setCheckedLocal((prev) => !prev);
    toggleVisited(rewind.id);
  };

  const handleOpen = (e: React.MouseEvent) => {
    e.preventDefault();
    if (rewind.url === '#') return;
    window.open(rewind.url, '_blank', 'noopener,noreferrer');
  };

  return (
    <article
      className="group rounded-card border border-border bg-card p-4 shadow-card hover:shadow-card-hover transition-colors"
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Logo url={rewind.url} name={rewind.name} size={32} />
            <div>
              <h3 className="font-semibold line-clamp-1" title={rewind.name}>
                {rewind.name}
              </h3>
              <p className="text-sm text-muted line-clamp-2">{rewind.tagline}</p>
            </div>
          </div>
          <div className="flex flex-col gap-1.5 items-end">
            <div className="flex items-center gap-1.5">
              <CategoryBadge category={rewind.category} />
              {rewind.requiresLogin && <LoginTag />}
            </div>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <button
            onClick={handleToggle}
            className="flex items-center gap-2 rounded-button border border-border px-3 py-2 text-sm hover:bg-accent/5 transition"
            aria-checked={checkedLocal}
            aria-label={`Mark "${rewind.name}" as visited`}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`shrink-0 ${checkedLocal ? 'text-accent' : 'text-muted'}`}
            >
              <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
              {checkedLocal && (
                <path d="M20 6L9 17l-5-5" />
              )}
            </svg>
            <span>Visited</span>
          </button>
          <a
            href={rewind.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleOpen}
            className="ml-auto flex items-center gap-1.5 rounded-button bg-accent px-3 py-2 text-xs font-semibold text-accent-text hover:opacity-90 transition disabled:opacity-50 disabled:pointer-events-none"
            aria-label={`Open "${rewind.name}" in a new tab`}
          >
            Open Rewind <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </article>
  );
}
