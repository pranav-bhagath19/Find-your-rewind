export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 sm:py-20" aria-labelledby="how-heading">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4 pb-8">
          <div>
            <div
              className="text-xs text-accent uppercase tracking-widest mb-1"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              02 / 03 /// PROTOCOL
            </div>
            <h2
              id="how-heading"
              className="text-3xl sm:text-5xl font-extrabold text-fg tracking-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              How it works.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-line border border-line">
          {/* Step 01: FIND */}
          <article className="panel bg-surface p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-line pb-2 mb-4" style={{ fontFamily: 'var(--font-mono)' }}>
                <span className="text-xs text-accent font-bold">STEP_01</span>
                <span className="text-xs text-muted">+</span>
              </div>

              {/* Orbit diagram */}
              <div className="hero-grid border border-line bg-ink h-36 flex items-center justify-center mb-5" aria-hidden="true">
                <svg viewBox="0 0 180 100" className="w-40 h-24" fill="none" stroke="currentColor" strokeWidth="1">
                  <ellipse cx="90" cy="50" rx="68" ry="24" className="text-fg/40" />
                  <ellipse cx="90" cy="50" rx="44" ry="15" className="text-fg/65" />
                  <circle cx="90" cy="50" r="6" className="fill-accent stroke-none" />
                  <circle cx="144" cy="36" r="3" className="fill-fg stroke-none" />
                  <circle cx="48" cy="58" r="2.5" className="fill-cat-dev-tools stroke-none" />
                </svg>
              </div>

              <h3
                className="text-2xl font-bold text-fg uppercase mb-2"
                style={{ fontFamily: 'var(--font-pixel)' }}
              >
                FIND
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                Search by tool or filter by category to locate your 2026 year-in-review pages.
              </p>
            </div>

            <dl className="mt-5 pt-3 border-t border-line grid grid-cols-2 gap-2 text-[10px]" style={{ fontFamily: 'var(--font-mono)' }}>
              <div>
                <dt className="text-muted">SHORTCUT</dt>
                <dd className="text-fg">/ OR CMD+K</dd>
              </div>
              <div>
                <dt className="text-muted">MODE</dt>
                <dd className="text-accent">INSTANT</dd>
              </div>
            </dl>
          </article>

          {/* Step 02: OPEN */}
          <article className="panel bg-surface p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-line pb-2 mb-4" style={{ fontFamily: 'var(--font-mono)' }}>
                <span className="text-xs text-accent font-bold">STEP_02</span>
                <span className="text-xs text-muted">+</span>
              </div>

              {/* Crosshair diagram */}
              <div className="hero-grid border border-line bg-ink h-36 flex items-center justify-center mb-5" aria-hidden="true">
                <svg viewBox="0 0 180 100" className="w-40 h-24" fill="none" stroke="currentColor" strokeWidth="1">
                  <circle cx="90" cy="50" r="30" className="text-fg/55" />
                  <circle cx="90" cy="50" r="14" className="text-accent" />
                  <line x1="40" y1="50" x2="140" y2="50" className="text-fg/40" />
                  <line x1="90" y1="10" x2="90" y2="90" className="text-fg/40" />
                  <path d="M98 42 L112 28 M112 28 L104 28 M112 28 L112 36" className="text-accent" strokeWidth="1.5" />
                </svg>
              </div>

              <h3
                className="text-2xl font-bold text-fg uppercase mb-2"
                style={{ fontFamily: 'var(--font-pixel)' }}
              >
                OPEN
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                Launch any official Rewind or Wrapped page in a new tab with one click.
              </p>
            </div>

            <dl className="mt-5 pt-3 border-t border-line grid grid-cols-2 gap-2 text-[10px]" style={{ fontFamily: 'var(--font-mono)' }}>
              <div>
                <dt className="text-muted">TARGET</dt>
                <dd className="text-fg">NEW TAB</dd>
              </div>
              <div>
                <dt className="text-muted">TRACKING</dt>
                <dd className="text-accent">AUTO-MARK</dd>
              </div>
            </dl>
          </article>

          {/* Step 03: REPAIR */}
          <article className="panel bg-surface p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-line pb-2 mb-4" style={{ fontFamily: 'var(--font-mono)' }}>
                <span className="text-xs text-accent font-bold">STEP_03</span>
                <span className="text-xs text-muted">+</span>
              </div>

              {/* Checkmark in target diagram */}
              <div className="hero-grid border border-line bg-ink h-36 flex items-center justify-center mb-5" aria-hidden="true">
                <svg viewBox="0 0 180 100" className="w-40 h-24" fill="none" stroke="currentColor" strokeWidth="1">
                  <rect x="58" y="18" width="64" height="64" className="text-fg/45" />
                  <circle cx="90" cy="50" r="22" className="text-px-green" />
                  <path d="M80 50 L87 57 L101 42" className="text-px-green" strokeWidth="2" />
                </svg>
              </div>

              <h3
                className="text-2xl font-bold text-fg uppercase mb-2"
                style={{ fontFamily: 'var(--font-pixel)' }}
              >
                REPAIR
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                Mark cards visited to repair their dead pixels and track your local progress.
              </p>
            </div>

            <dl className="mt-5 pt-3 border-t border-line grid grid-cols-2 gap-2 text-[10px]" style={{ fontFamily: 'var(--font-mono)' }}>
              <div>
                <dt className="text-muted">STORAGE</dt>
                <dd className="text-fg">LOCAL ONLY</dd>
              </div>
              <div>
                <dt className="text-muted">STATE</dt>
                <dd className="text-px-green">REPAIRED</dd>
              </div>
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
}
