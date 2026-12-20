import { Link } from 'react-router-dom';

export function CTA() {
  return (
    <section className="py-12 sm:py-16" aria-label="Submit a Rewind">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <div className="panel bg-surface overflow-hidden">
          <div className="hazard-stripes h-4 w-full border-b border-line" aria-hidden="true" />

          <div className="p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 relative">
            <span
              className="hidden sm:inline-block absolute top-3 right-4 text-xs text-muted"
              style={{ fontFamily: 'var(--font-mono)' }}
              aria-hidden="true"
            >
              +
            </span>

            <div>
              <div
                className="text-xs text-accent uppercase tracking-widest mb-2"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                03 / 03 /// CONTRIBUTE
              </div>
              <h2
                className="text-2xl sm:text-4xl font-extrabold text-fg uppercase tracking-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                MISSING A REWIND?
              </h2>
              <p className="mt-2 text-sm text-muted max-w-xl">
                Know a 2026 Wrapped or Year-in-Review page that should be indexed here? Submit it via GitHub.
              </p>
            </div>

            <Link
              to="/submit"
              className="btn-poster btn-poster-accent shrink-0 px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-center"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              SUBMIT IT ▸
            </Link>
          </div>

          <div className="hazard-stripes h-4 w-full border-t border-line" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
