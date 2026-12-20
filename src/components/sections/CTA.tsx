import { Link } from 'react-router-dom';

export function CTA() {
  return (
    <section className="py-12" aria-labelledby="cta-heading">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div
          className="space-panel relative overflow-hidden rounded-card border border-border-hover bg-panel/60 backdrop-blur-md p-6 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 65% 90% at 85% 50%, rgba(124, 92, 255, 0.2), rgba(62, 230, 255, 0.08) 50%, transparent 75%)',
          }}
        >
          <div>
            <h2 id="cta-heading" className="text-xl sm:text-2xl font-semibold text-fg">
              Missing a Rewind?
            </h2>
            <p className="mt-1.5 text-sm text-secondary">
              Know a 2026 Wrapped or Year-in-Review page that isn&apos;t listed yet? Open a GitHub issue.
            </p>
          </div>

          <Link
            to="/submit"
            className="shrink-0 inline-flex items-center gap-1.5 rounded-button bg-accent px-5 py-2.5 text-sm font-medium text-accent-text hover:bg-accent-hover transition-colors duration-150"
          >
            Submit it →
          </Link>
        </div>
      </div>
    </section>
  );
}
