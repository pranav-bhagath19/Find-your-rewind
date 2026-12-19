import { Link } from 'react-router-dom';
import { Nav } from '../components/sections/Nav';
import { Footer } from '../components/sections/Footer';
import { ProgressBar } from '../components/ProgressBar';
import { config } from '../config';

export function About() {
  return (
    <>
      <Nav />
      <main className="flex-1 py-12 px-4 sm:px-6 max-w-3xl mx-auto w-full">
        <header className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-fg">About All Rewinds</h1>
          <p className="mt-2 text-sm text-secondary">
            A fast, zero-tracking directory of 2026 Rewind, Wrapped, and Year-in-Review pages.
          </p>
        </header>

        <div className="space-y-4">
          <article className="rounded-card border border-border bg-surface p-6 space-y-2">
            <h2 className="text-base font-semibold text-fg">What is this?</h2>
            <p className="text-sm text-secondary leading-relaxed">
              Every December, developer tools, AI apps, and media platforms ship their year-in-review pages. All
              Rewinds collects them in one place so you can find yours quickly and check them off as you go.
            </p>
          </article>

          <article className="rounded-card border border-border bg-surface p-6 space-y-2">
            <h2 className="text-base font-semibold text-fg">Privacy &amp; storage</h2>
            <p className="text-sm text-secondary leading-relaxed">
              Static site, no backend, no analytics, and no cookies. Your visited checklist is stored locally in your
              browser via <code className="text-fg" style={{ fontFamily: 'var(--font-mono)' }}>localStorage</code>.
            </p>
          </article>

          <article className="rounded-card border border-border bg-surface p-6 space-y-2">
            <h2 className="text-base font-semibold text-fg">Open source</h2>
            <p className="text-sm text-secondary leading-relaxed">
              Missing a page?{' '}
              <Link to="/submit" className="text-accent-hover hover:underline">
                Submit a Rewind
              </Link>{' '}
              or view the source on{' '}
              <a
                href={config.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-hover hover:underline"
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
    </>
  );
}
