import { Compass, ExternalLink, Sparkles } from 'lucide-react';

const steps = [
  {
    num: '01',
    title: 'Find',
    description: 'Search by tool or filter by sector to spot your 2026 year-in-review pages.',
    icon: Compass,
    glow: 'rgba(62, 230, 255, 0.22)',
  },
  {
    num: '02',
    title: 'Open',
    description: 'Launch any official Rewind or Wrapped page in a new tab with one click.',
    icon: ExternalLink,
    glow: 'rgba(124, 92, 255, 0.22)',
  },
  {
    num: '03',
    title: 'Explore',
    description: 'Mark systems explored to repair their dead pixels and track your progress.',
    icon: Sparkles,
    glow: 'rgba(42, 255, 90, 0.18)',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20" aria-labelledby="how-heading">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <h2 id="how-heading" className="text-2xl sm:text-3xl font-semibold text-fg text-center mb-14">
          How it works
        </h2>

        <div className="relative">
          {/* Connecting dotted orbit line behind the 3 planet cards on desktop */}
          <svg
            className="hidden md:block pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[78%] h-24 z-0"
            viewBox="0 0 800 100"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M 40 60 Q 400 -10 760 60"
              stroke="rgba(160, 170, 255, 0.22)"
              strokeWidth="2"
              strokeDasharray="4 10"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center">
            {steps.map((s) => {
              const Icon = s.icon;
              return (
                <article
                  key={s.num}
                  className="glass-card w-64 h-64 sm:w-72 sm:h-72 rounded-full flex flex-col items-center justify-center text-center p-7 transition-transform duration-200 hover:-translate-y-1.5"
                  style={{
                    borderRadius: '9999px',
                    boxShadow: `inset 1px 1px 0 rgba(255,255,255,0.1), 0 0 50px ${s.glow}`,
                  }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs text-cyan" style={{ fontFamily: 'var(--font-mono)' }}>
                      {s.num}
                    </span>
                    <Icon className="w-4 h-4 text-accent-hover" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-semibold text-fg">{s.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-secondary leading-relaxed">
                    {s.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
