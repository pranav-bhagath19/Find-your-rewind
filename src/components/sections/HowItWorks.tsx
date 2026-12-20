import { CheckSquare, ExternalLink, Search } from 'lucide-react';

const steps = [
  {
    num: '01',
    title: 'Find',
    description: 'Search by tool name or filter by category to locate your 2026 year-in-review pages.',
    icon: Search,
  },
  {
    num: '02',
    title: 'Open',
    description: 'Launch any official Rewind or Wrapped page in a new tab with one click.',
    icon: ExternalLink,
  },
  {
    num: '03',
    title: 'Repair',
    description: 'Every visited card repairs its dead pixels into steady green and saves locally.',
    icon: CheckSquare,
  },
];

export function HowItWorks() {
  return (
    <section className="py-12 border-t border-border" aria-labelledby="how-heading">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <h2 id="how-heading" className="text-xl font-semibold text-fg mb-6">
          How it works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <article
                key={s.num}
                className="space-panel rounded-card border border-border bg-panel/75 backdrop-blur-md p-5 flex flex-col gap-3 hover:border-border-hover transition-colors duration-150"
              >
                <div className="flex items-center justify-between text-muted">
                  <span className="text-xs font-medium text-cyan" style={{ fontFamily: 'var(--font-mono)' }}>
                    {s.num}
                  </span>
                  <Icon className="w-4 h-4 text-accent-hover" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-fg">{s.title}</h3>
                  <p className="mt-1 text-sm text-secondary leading-relaxed">{s.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
