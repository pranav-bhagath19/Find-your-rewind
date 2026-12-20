import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { type Rewind } from '../types';
import { Logo } from './Logo';
import { CategoryBadge } from './CategoryBadge';
import { LoginTag } from './LoginTag';
import { Barcode } from './Barcode';
import { CategoryArt } from './CategoryArt';
import { useVisited } from '../contexts/VisitedContext';

interface CardProps {
  rewind: Rewind;
  index: number;
  featuredSpan?: boolean;
}

function splitName(name: string): { company: string | null; title: string } {
  const parts = name.split(' — ');
  if (parts.length > 1) {
    return { company: parts[0], title: parts.slice(1).join(' — ') };
  }
  return { company: null, title: name };
}

function hashId(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) {
    h = (h * 31 + id.charCodeAt(i)) >>> 0;
  }
  return h;
}

const PIXEL_COLORS = ['var(--px-red)', 'var(--px-green)', 'var(--px-blue)', 'var(--px-white)'];

export function Card({ rewind, index, featuredSpan = false }: CardProps) {
  const { isVisited, toggleVisited, markVisited } = useVisited();
  const visited = isVisited(rewind.id);
  const [justRepaired, setJustRepaired] = useState(false);

  const { company, title } = splitName(rewind.name);
  const code = `RW-${String(index + 1).padStart(2, '0')}`;

  const h = hashId(rewind.id);
  const deadPixels = [
    { top: 10 + (h % 24), left: 6, color: PIXEL_COLORS[h % 4] },
    { bottom: 12 + ((h >> 3) % 28), right: 6, color: PIXEL_COLORS[(h >> 2) % 4] },
    { top: 6, right: 32 + ((h >> 5) % 40), color: PIXEL_COLORS[(h >> 4) % 4] },
  ];

  const handleToggle = () => {
    if (!visited) {
      setJustRepaired(true);
      setTimeout(() => setJustRepaired(false), 380);
    }
    toggleVisited(rewind.id);
  };

  const handleOpen = () => {
    if (!visited) {
      setJustRepaired(true);
      setTimeout(() => setJustRepaired(false), 380);
      markVisited(rewind.id);
    }
  };

  return (
    <article
      id={`rewind-${rewind.id}`}
      tabIndex={-1}
      className={`panel panel-interactive relative flex flex-col justify-between p-5 bg-surface overflow-hidden h-full ${
        featuredSpan ? 'lg:col-span-2' : ''
      }`}
    >
      {/* One-shot scanline sweep on hover */}
      <span className="panel-scanline" aria-hidden="true" />

      {/* Dead pixels (unvisited) or repaired green pixel */}
      {!visited ? (
        <div className="pointer-events-none" aria-hidden="true">
          {deadPixels.map((dp, i) => (
            <span
              key={i}
              className="absolute w-[2px] h-[2px] z-10"
              style={{
                top: dp.top,
                bottom: dp.bottom,
                left: dp.left,
                right: dp.right,
                backgroundColor: dp.color,
              }}
            />
          ))}
        </div>
      ) : (
        <span
          className={`pointer-events-none absolute top-2.5 right-2.5 w-[3px] h-[3px] bg-px-green z-10 ${
            justRepaired ? 'animate-pixel-repair' : ''
          }`}
          aria-hidden="true"
        />
      )}

      {/* Tilted REPAIRED sticker when visited */}
      {visited && (
        <div
          className="pointer-events-none absolute top-11 right-3 z-20 bg-accent text-ink border border-ink px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest rotate-[-6deg] shadow-[2px_2px_0_#07080A]"
          style={{ fontFamily: 'var(--font-mono)' }}
          aria-hidden="true"
        >
          REPAIRED
        </div>
      )}

      {/* Top Bar: RW-nn + Category Tag + "+" */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-line">
        <span className="text-[11px] text-muted tracking-widest" style={{ fontFamily: 'var(--font-mono)' }}>
          {code}
        </span>
        <div className="flex items-center gap-2.5">
          <CategoryBadge category={rewind.category} />
          <span className="text-xs text-muted select-none" style={{ fontFamily: 'var(--font-mono)' }} aria-hidden="true">
            +
          </span>
        </div>
      </div>

      {/* Body (dims at most 8% when visited, never the logo) */}
      <div className={`flex-1 flex flex-col gap-4 py-4 ${featuredSpan ? 'lg:flex-row lg:items-stretch' : ''}`}>
        {featuredSpan && (
          <CategoryArt category={rewind.category} className="w-full lg:w-52 h-32 lg:h-auto shrink-0" />
        )}

        <div className="flex-1 flex flex-col justify-between min-w-0">
          <div className="flex items-start gap-3.5">
            {/* Logo never dimmed */}
            <Logo
              url={rewind.url}
              name={rewind.name}
              logo={rewind.logo}
              size={featuredSpan ? 84 : 72}
              padding={10}
            />

            <div className={`min-w-0 flex-1 ${visited ? 'opacity-92' : ''}`}>
              {company && (
                <div
                  className="text-[10px] text-muted uppercase tracking-widest mb-0.5 truncate"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {company}
                </div>
              )}
              <h3 className="rgb-glitch-title text-[18px] font-semibold text-fg leading-snug line-clamp-2">
                {title}
              </h3>
            </div>
          </div>

          <p className={`mt-3 text-sm text-muted leading-relaxed line-clamp-2 ${visited ? 'opacity-92' : ''}`}>
            {rewind.tagline}
          </p>

          {/* Spec Table with Hairlines */}
          <div className={`mt-4 pt-3 border-t border-line flex items-end justify-between gap-3 ${visited ? 'opacity-92' : ''}`}>
            <dl className="flex-1 grid grid-cols-3 gap-2 text-[10px]" style={{ fontFamily: 'var(--font-mono)' }}>
              <div>
                <dt className="text-muted uppercase mb-0.5">ACCESS</dt>
                <dd>
                  <LoginTag requiresLogin={rewind.requiresLogin} />
                </dd>
              </div>
              <div>
                <dt className="text-muted uppercase mb-0.5">ADDED</dt>
                <dd className="text-fg">{rewind.addedOn}</dd>
              </div>
              <div>
                <dt className="text-muted uppercase mb-0.5">STATUS</dt>
                <dd className={visited ? 'text-px-green font-bold' : 'text-muted'}>
                  {visited ? 'REPAIRED' : 'UNVISITED'}
                </dd>
              </div>
            </dl>

            <Barcode seed={rewind.id} height={18} className="w-16 text-fg/65 shrink-0 hidden sm:block" />
          </div>
        </div>
      </div>

      {/* Footer: 22px square VISITED checkbox + OPEN ▸ */}
      <div className="pt-3 border-t border-line flex items-center justify-between gap-3">
        <button
          type="button"
          role="checkbox"
          aria-checked={visited}
          onClick={handleToggle}
          className="inline-flex items-center gap-2.5 text-xs uppercase tracking-wider text-fg hover:text-accent transition-colors cursor-pointer"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          <span
            className={`w-[22px] h-[22px] border flex items-center justify-center transition-colors ${
              visited
                ? 'bg-px-green border-px-green text-ink'
                : 'bg-ink border-line-strong hover:border-accent'
            }`}
            aria-hidden="true"
          >
            {visited && <Check className="w-3.5 h-3.5 stroke-[3]" />}
          </span>
          <span>VISITED</span>
        </button>

        <a
          href={rewind.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleOpen}
          aria-label={`Open ${rewind.name} (opens in new tab)`}
          className="btn-poster btn-poster-accent inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          <span>OPEN ▸</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
