import { Link } from 'react-router-dom';
import { Nav } from '../components/sections/Nav';
import { Footer } from '../components/sections/Footer';
import { ProgressBar } from '../components/ProgressBar';
import { config } from '../config';

export function About() {
  return (
    <div className="min-h-screen flex flex-col bg-bg bg-grid-dots relative">
      <div className="pointer-events-none fixed inset-0 bg-noise" aria-hidden="true" />
      <Nav />
      <main className="relative z-10 flex-1 py-12 sm:py-16 px-4 sm:px-6 max-w-3xl mx-auto w-full">
        <header className="mb-10">
          <span
            className="text-xs uppercase tracking-wider text-accent"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            About
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-semibold text-fg">About All Rewinds</h1>
          <p className="mt-3 text-sm sm:text-base text-secondary">
            A fast, zero-tracking directory of 2026 Rewind, Wrapped, and Year-in-Review pages.
          </p>
        </header>

        <div className="space-y-4">
          <article className="rounded-card border border-border bg-surface p-6 space-y-2">
            <h2 className="text-lg font-semibold text-fg">What is this?</h2>
            <p className="text-sm text-secondary leading-relaxed">
              Every December, developer tools, AI apps, and media platforms ship their year-in-review pages. All
              Rewinds collects them in one place so you can find yours quickly and check them off as you go.
            </p>
          </article>

          <article className="rounded-card border border-border bg-surface p-6 space-y-2">
            <h2 className="text-lg font-semibold text-fg">Privacy &amp; storage</h2>
            <p className="text-sm text-secondary leading-relaxed">
              Static site, no backend, no analytics, and no cookies. Your visited checklist is stored locally in your
              browser via <code className="text-fg" style={{ fontFamily: 'var(--font-mono)' }}>localStorage</code>.
            </p>
          </article>

          <article className="rounded-card border border-border bg-surface p-6 space-y-2">
            <h2 className="text-lg font-semibold text-fg">Open source</h2>
            <p className="text-sm text-secondary leading-relaxed">
              Missing a page?{' '}
              <Link to="/submit" className="text-accent hover:underline">
                Submit a Rewind
              </Link>{' '}
              or view the source on{' '}
              <a
                href={config.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                GitHub (opens in new tab)
              </a>
              . Not affiliated with the companies listed.
            </p>
          </article>
        </div>
      </main>
      <Footer />
      <ProgressBar />
    </div>
  );
}
