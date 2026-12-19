import { Link } from 'react-router-dom';

export function CTA() {
  return (
    <section className="py-10" aria-labelledby="cta-heading">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="rounded-card border border-border bg-surface p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 id="cta-heading" className="text-lg sm:text-xl font-semibold text-fg">
              Missing a Rewind?
            </h2>
            <p className="mt-1 text-sm text-secondary">
              Know a 2026 Wrapped or Year-in-Review page that isn&apos;t listed? Open a GitHub issue.
            </p>
          </div>

          <Link
            to="/submit"
            className="shrink-0 inline-flex items-center gap-1.5 rounded-button bg-accent px-4 py-2 text-sm font-medium text-accent-text hover:bg-accent-hover transition-colors duration-150"
          >
            Submit it →
          </Link>
        </div>
      </div>
    </section>
  );
}
