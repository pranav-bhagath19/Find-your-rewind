const steps = [
  {
    num: '01',
    title: 'Find',
    description: 'Search by name or filter by category to spot the tools and platforms you used in 2026.',
  },
  {
    num: '02',
    title: 'Open',
    description: 'Launch each official Rewind or Wrapped page in a new tab with one click.',
  },
  {
    num: '03',
    title: 'Tick off',
    description: 'Mark Rewinds as visited. Progress stays locally in your browser — no account needed.',
  },
];

export function HowItWorks() {
  return (
    <section className="py-16 sm:py-20" aria-labelledby="how-it-works-heading">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <span
            className="text-xs uppercase tracking-wider text-accent"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            Workflow
          </span>
          <h2 id="how-it-works-heading" className="mt-2 text-2xl sm:text-3xl font-semibold text-fg">
            How it works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {steps.map((s) => (
            <article
              key={s.num}
              className="rounded-card border border-border bg-surface p-6 flex flex-col gap-4 hover:border-border-hover transition duration-150"
            >
              <span
                className="text-3xl font-semibold text-accent/90"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {s.num}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-fg">{s.title}</h3>
                <p className="mt-1.5 text-sm text-secondary leading-relaxed">{s.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
