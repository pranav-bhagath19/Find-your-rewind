import { Link } from 'react-router-dom';

export function CTA() {
  return (
    <section className="py-16 sm:py-20" aria-labelledby="cta-heading">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div
          className="glass-card rounded-[32px] p-8 sm:p-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
          style={{
            borderRadius: '32px',
            backgroundImage:
              'radial-gradient(ellipse 70% 100% at 85% 50%, rgba(124, 92, 255, 0.24), rgba(62, 230, 255, 0.12) 45%, transparent 75%)',
          }}
        >
          <div>
            <h2 id="cta-heading" className="text-2xl sm:text-3xl font-semibold text-fg">
              Missing a Rewind?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-secondary max-w-lg">
              Know a 2026 Wrapped or Year-in-Review page that isn&apos;t in the constellation yet? Submit it via GitHub.
            </p>
          </div>

          <Link
            to="/submit"
            className="shrink-0 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-accent-text hover:opacity-90 transition-opacity duration-150"
            style={{
              background: 'linear-gradient(135deg, var(--color-accent), var(--color-cyan))',
              boxShadow: '0 6px 24px rgba(124, 92, 255, 0.35)',
            }}
          >
            Submit it →
          </Link>
        </div>
      </div>
    </section>
  );
}
