import { ArrowUpRight, Check } from 'lucide-react';
import { type Rewind } from '../types';
import { Logo } from './Logo';
import { CategoryBadge } from './CategoryBadge';
import { LoginTag } from './LoginTag';
import { Barcode } from './Barcode';
import { useVisited } from '../contexts/VisitedContext';

interface CardProps {
  rewind: Rewind;
  index: number;
}

export function Card({ rewind }: CardProps) {
  const { isVisited, toggleVisited, markVisited } = useVisited();
  const visited = isVisited(rewind.id);

  return (
    <article
      id={`rewind-${rewind.id}`}
      tabIndex={-1}
      className="panel panel-interactive relative flex flex-col px-5 bg-surface overflow-hidden"
    >
      {/* a) Top bar: 40px */}
      <div className="h-[40px] flex items-center justify-between gap-2 border-b border-line shrink-0">
        <span className="text-[11px] text-muted tracking-widest whitespace-nowrap" style={{ fontFamily: 'var(--font-mono)' }}>
          FYR // 2026
        </span>
        <CategoryBadge category={rewind.category} />
      </div>

      {/* b) Identity row: 88px */}
      <div className="h-[88px] flex items-start gap-3.5 pt-3 shrink-0">
        <Logo
          url={rewind.url}
          name={rewind.name}
          logo={rewind.logo}
          logoDomain={rewind.logoDomain}
          size={72}
          padding={10}
        />

        <div className={`min-w-0 flex-1 ${visited ? 'opacity-92' : ''}`}>
          <div
            className="text-[10px] text-muted uppercase tracking-widest mb-1 truncate"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {rewind.brand}
          </div>
          <h3 className="text-[18px] leading-[24px] font-semibold text-fg line-clamp-2">
            {rewind.title}
          </h3>
        </div>
      </div>

      {/* c) Tagline: fixed 2-line height */}
      <div className={`mt-3 h-[44px] shrink-0 ${visited ? 'opacity-92' : ''}`}>
        <p className="text-[14px] leading-[22px] text-muted line-clamp-2">
          {rewind.tagline}
        </p>
      </div>

      {/* d) Spec row: 52px, no wrapping */}
      <div
        className={`mt-3 h-[52px] border-t border-line flex items-center justify-between gap-3 shrink-0 whitespace-nowrap ${
          visited ? 'opacity-92' : ''
        }`}
      >
        <dl className="flex items-center gap-6 text-[10px]" style={{ fontFamily: 'var(--font-mono)' }}>
          <div>
            <dt className="text-muted uppercase mb-0.5">ACCESS</dt>
            <dd>
              <LoginTag requiresLogin={rewind.requiresLogin} />
            </dd>
          </div>
          <div>
            <dt className="text-muted uppercase mb-0.5">STATUS</dt>
            <dd className={`whitespace-nowrap ${visited ? 'text-visited font-bold' : 'text-muted'}`}>
              {visited ? 'VISITED' : 'NOT VISITED'}
            </dd>
          </div>
        </dl>

        <Barcode seed={rewind.id} height={18} className="w-16 text-fg/65 shrink-0" />
      </div>

      {/* e) Footer: 64px */}
      <div className="h-[64px] border-t border-line flex items-center justify-between gap-3 shrink-0">
        <button
          type="button"
          role="checkbox"
          aria-checked={visited}
          onClick={() => toggleVisited(rewind.id)}
          className="inline-flex items-center gap-2.5 text-xs tracking-wider text-fg hover:text-accent transition-colors cursor-pointer whitespace-nowrap"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          <span
            className={`w-[22px] h-[22px] border flex items-center justify-center transition-colors ${
              visited
                ? 'bg-visited border-visited text-ink'
                : 'bg-ink border-line-strong hover:border-accent'
            }`}
            aria-hidden="true"
          >
            {visited && <Check className="w-3.5 h-3.5 stroke-[3]" />}
          </span>
          <span>Visited</span>
        </button>

        <a
          href={rewind.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => markVisited(rewind.id)}
          aria-label={`Open ${rewind.name} (opens in new tab)`}
          className="btn-poster btn-poster-accent inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          <span>OPEN ▸</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
