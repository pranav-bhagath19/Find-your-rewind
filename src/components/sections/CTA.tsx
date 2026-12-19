import { Link } from 'react-router-dom';

const stars = [
  { top: '16%', left: '8%', color: 'bg-yellow', delay: '0s' },
  { top: '28%', left: '22%', color: 'bg-cyan', delay: '0.6s' },
  { top: '72%', left: '14%', color: 'bg-magenta', delay: '1.1s' },
  { top: '20%', left: '78%', color: 'bg-green', delay: '0.3s' },
  { top: '65%', left: '88%', color: 'bg-yellow', delay: '0.9s' },
  { top: '80%', left: '64%', color: 'bg-cyan', delay: '1.4s' },
];

export function CTA() {
  return (
    <section className="py-12" aria-labelledby="cta-heading">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="relative overflow-hidden border-4 border-border-bright bg-panel p-8 sm:p-12 pixel-shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          {stars.map((s, i) => (
            <span
              key={i}
              className={`pointer-events-none absolute w-1 h-1 ${s.color} pixel-star`}
              style={{ top: s.top, left: s.left, animationDelay: s.delay }}
              aria-hidden="true"
            />
          ))}

          <div className="relative z-10">
            <h2
              id="cta-heading"
              className="text-lg sm:text-2xl text-yellow leading-relaxed"
              style={{ fontFamily: 'var(--font-pixel)', textShadow: '3px 3px 0 #000' }}
            >
              MISSING A REWIND?
            </h2>
            <p className="mt-2 text-sm text-secondary max-w-lg">
              Know a 2026 Wrapped or Year-in-Review page that isn&apos;t in the directory? Submit it via GitHub.
            </p>
          </div>

          <Link
            to="/submit"
            className="relative z-10 shrink-0 pixel-btn inline-flex items-center gap-2 px-5 py-3 bg-cyan text-bg border-4 border-border-bright text-xs"
            style={{ fontFamily: 'var(--font-pixel)' }}
          >
            SUBMIT IT ▶
          </Link>
        </div>
      </div>
    </section>
  );
}
