import { Link } from 'react-router-dom';
import { Nav } from '../components/sections/Nav';
import { Footer } from '../components/sections/Footer';
import { ProgressBar } from '../components/ProgressBar';
import { config } from '../config';

export function About() {
  return (
    <div className="min-h-screen flex flex-col bg-bg text-fg">
      <Nav />
      <main className="flex-1 py-16 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto w-full">
        <header className="mb-10">
          <span
            className="text-xs uppercase tracking-widest"
            style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-badge-text)' }}
          >
            ABOUT
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-medium tracking-tight text-fg">About All Rewinds</h1>
          <p className="mt-3 text-base text-muted">
            A community directory of year-end Rewind / Wrapped / Year-in-Review pages.
          </p>
        </header>

        <div className="space-y-6">
          <article className="rounded-panel border border-border bg-bg-elevated p-6 space-y-3">
            <h2 className="text-lg font-medium text-fg">What is this?</h2>
            <p className="text-sm text-muted leading-relaxed">
              All Rewinds is a small directory of year-end Rewind / Wrapped / Year-in-Review pages from different
              companies. Pick one and open it in a new tab — no backend, no tracking, just links.
            </p>
            <p className="text-sm text-muted leading-relaxed">
              Every December, companies release their &ldquo;year in review&rdquo; pages. This site collects them in one
              place so you can find yours quickly.
            </p>
          </article>

          <article className="rounded-panel border border-border bg-bg-elevated p-6 space-y-3">
            <h2 className="text-lg font-medium text-fg">How it works</h2>
            <ul className="space-y-2 text-sm text-muted list-disc pl-5">
              <li>
                <strong className="text-fg">Browse</strong> — Use categories or search to find rewinds
              </li>
              <li>
                <strong className="text-fg">Open</strong> — Click &ldquo;Open Rewind&rdquo; to launch the official page
              </li>
              <li>
                <strong className="text-fg">Track</strong> — Mark rewinds as visited; your progress saves locally
              </li>
            </ul>
          </article>

          <article className="rounded-panel border border-border bg-bg-elevated p-6 space-y-3">
            <h2 className="text-lg font-medium text-fg">Submit a Rewind</h2>
            <p className="text-sm text-muted leading-relaxed">
              Know a year-end page we&apos;re missing?{' '}
              <Link to="/submit" className="text-accent hover:underline">
                Submit it via GitHub
              </Link>
              . We&apos;ll review and add it to the directory.
            </p>
          </article>

          <article className="rounded-panel border border-border bg-bg-elevated p-6 space-y-3">
            <h2 className="text-lg font-medium text-fg">Tech stack &amp; disclaimer</h2>
            <p className="text-sm text-muted leading-relaxed">
              Built with Vite + React + TypeScript, Tailwind CSS v4, framer-motion, and react-router. Source code on{' '}
              <a
                href={config.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                GitHub (opens in new tab)
              </a>
              .
            </p>
            <p className="text-sm text-muted leading-relaxed">
              Not affiliated with the companies listed. All trademarks belong to their respective owners. No data is
              collected, no tracking, no cookies.
            </p>
          </article>
        </div>
      </main>
      <Footer />
      <ProgressBar />
    </div>
  );
}
