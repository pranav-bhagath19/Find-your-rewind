import { Link } from 'react-router-dom';

export function CTA() {
  return (
    <section className="py-12 sm:py-16" aria-labelledby="cta-heading">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div
          className="relative overflow-hidden rounded-card border border-border bg-surface p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 60% 80% at 85% 50%, rgba(139, 92, 246, 0.18), transparent 70%)',
          }}
        >
          <div>
            <h2 id="cta-heading" className="text-2xl sm:text-3xl font-semibold text-fg">
              Missing a Rewind?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-secondary max-w-lg">
              Know a 2026 Wrapped or Year-in-Review page that isn&apos;t listed yet? Open a quick GitHub issue.
            </p>
          </div>
          <Link
            to="/submit"
            className="shrink-0 inline-flex items-center gap-2 rounded-button bg-accent px-5 py-2.5 text-sm font-medium text-accent-text hover:bg-accent-hover transition duration-150"
          >
            Submit it <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
