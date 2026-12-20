import { type Category } from '../types';
import { CATEGORY_COLOR_VAR } from '../lib/categoryColors';

export function CategoryArt({ category, className = '' }: { category: Category; className?: string }) {
  const color = CATEGORY_COLOR_VAR[category] || '#EDE6D3';

  return (
    <div className={`relative overflow-hidden border border-line bg-ink ${className}`} aria-hidden="true">
      {/* Halftone fade overlay */}
      <div className="halftone absolute inset-0 opacity-25 pointer-events-none" />

      {category === 'dev-tools' && (
        <svg viewBox="0 0 240 130" className="w-full h-full" fill="none" stroke={color} strokeWidth="1">
          <circle cx="120" cy="65" r="46" />
          <ellipse cx="120" cy="65" rx="22" ry="46" />
          <ellipse cx="120" cy="65" rx="38" ry="46" strokeOpacity="0.55" />
          <line x1="74" y1="65" x2="166" y2="65" />
          <line x1="80" y1="43" x2="160" y2="43" strokeOpacity="0.65" />
          <line x1="80" y1="87" x2="160" y2="87" strokeOpacity="0.65" />
          <line x1="120" y1="19" x2="120" y2="111" />
        </svg>
      )}

      {category === 'coding' && (
        <svg viewBox="0 0 240 130" className="w-full h-full" fill="none" stroke={color} strokeWidth="1">
          <rect x="16" y="12" width="208" height="106" />
          <rect x="52" y="30" width="136" height="70" strokeOpacity="0.8" />
          <rect x="86" y="48" width="68" height="34" strokeOpacity="0.65" />
          <rect x="108" y="59" width="24" height="12" />
          <line x1="16" y1="12" x2="108" y2="59" />
          <line x1="224" y1="12" x2="132" y2="59" />
          <line x1="16" y1="118" x2="108" y2="71" />
          <line x1="224" y1="118" x2="132" y2="71" />
          <line x1="120" y1="12" x2="120" y2="59" strokeOpacity="0.45" />
          <line x1="120" y1="71" x2="120" y2="118" strokeOpacity="0.45" />
        </svg>
      )}

      {category === 'platforms' && (
        <svg viewBox="0 0 240 130" className="w-full h-full" fill="none" stroke={color} strokeWidth="1">
          {[0, 1, 2, 3, 4, 5, 6].map((row) => {
            const yBase = 48 + row * 12;
            const peak = 26 - row * 2;
            return (
              <path
                key={row}
                d={`M 10 ${yBase} Q 65 ${yBase - peak}, 120 ${yBase - 6} T 230 ${yBase}`}
                strokeOpacity={0.9 - row * 0.08}
              />
            );
          })}
          <line x1="10" y1="120" x2="230" y2="120" strokeOpacity="0.4" />
        </svg>
      )}

      {(category === 'community' || category === 'other') && (
        <svg viewBox="0 0 240 130" className="w-full h-full" fill="none" stroke={color} strokeWidth="1">
          <ellipse cx="120" cy="65" rx="88" ry="28" transform="rotate(-14 120 65)" />
          <ellipse cx="120" cy="65" rx="64" ry="20" transform="rotate(-14 120 65)" strokeOpacity="0.7" />
          <ellipse cx="120" cy="65" rx="40" ry="12" transform="rotate(-14 120 65)" strokeOpacity="0.5" />
          <circle cx="120" cy="65" r="7" fill={color} />
          <circle cx="196" cy="46" r="3" fill={color} />
          <circle cx="62" cy="78" r="2.5" fill={color} />
        </svg>
      )}
    </div>
  );
}
