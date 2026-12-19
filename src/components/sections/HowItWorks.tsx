const steps = [
  {
    title: '1 FIND',
    color: 'var(--color-cyan)',
    description: 'Search by tool name or filter by category to find your 2026 year-in-review pages.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 8 8" style={{ imageRendering: 'pixelated' }} aria-hidden="true">
        <rect x="2" y="1" width="3" height="1" fill="#22D3EE" />
        <rect x="1" y="2" width="1" height="3" fill="#22D3EE" />
        <rect x="5" y="2" width="1" height="3" fill="#22D3EE" />
        <rect x="2" y="5" width="3" height="1" fill="#22D3EE" />
        <rect x="5" y="5" width="1" height="1" fill="#FACC15" />
        <rect x="6" y="6" width="1" height="1" fill="#FACC15" />
      </svg>
    ),
  },
  {
    title: '2 OPEN',
    color: 'var(--color-magenta)',
    description: 'Launch any official Rewind or Wrapped page in a new tab with one click.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 8 8" style={{ imageRendering: 'pixelated' }} aria-hidden="true">
        <rect x="1" y="1" width="4" height="1" fill="#FF4D8D" />
        <rect x="1" y="2" width="1" height="5" fill="#FF4D8D" />
        <rect x="2" y="6" width="5" height="1" fill="#FF4D8D" />
        <rect x="6" y="4" width="1" height="2" fill="#FF4D8D" />
        <rect x="4" y="1" width="3" height="1" fill="#FACC15" />
        <rect x="6" y="1" width="1" height="3" fill="#FACC15" />
        <rect x="4" y="3" width="1" height="1" fill="#FACC15" />
        <rect x="5" y="2" width="1" height="1" fill="#FACC15" />
      </svg>
    ),
  },
  {
    title: '3 TICK OFF',
    color: 'var(--color-green)',
    description: 'Check off each Rewind as you visit it. Progress saves locally in your browser.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 8 8" style={{ imageRendering: 'pixelated' }} aria-hidden="true">
        <rect x="1" y="1" width="6" height="6" fill="none" stroke="#4ADE80" strokeWidth="1" />
        <rect x="2" y="4" width="1" height="1" fill="#4ADE80" />
        <rect x="3" y="5" width="1" height="1" fill="#4ADE80" />
        <rect x="4" y="4" width="1" height="1" fill="#4ADE80" />
        <rect x="5" y="3" width="1" height="1" fill="#4ADE80" />
      </svg>
    ),
  },
];

export function HowItWorks() {
  return (
    <section className="py-12" aria-labelledby="how-heading">
      <div className="max-w-[1200px] mx-auto px-4">
        <h2
          id="how-heading"
          className="text-lg sm:text-xl text-fg mb-6"
          style={{ fontFamily: 'var(--font-pixel)' }}
        >
          HOW IT WORKS
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s) => (
            <article
              key={s.title}
              className="border-4 bg-panel-raised p-6 pixel-shadow flex flex-col gap-4"
              style={{ borderColor: s.color }}
            >
              <div className="flex items-center justify-between">
                <h3
                  className="text-sm sm:text-base"
                  style={{ fontFamily: 'var(--font-pixel)', color: s.color }}
                >
                  {s.title}
                </h3>
                {s.icon}
              </div>
              <p className="text-sm text-secondary leading-relaxed">{s.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
