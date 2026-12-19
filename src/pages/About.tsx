import { Link } from 'react-router-dom';
import { Nav } from '../components/sections/Nav';
import { Footer } from '../components/sections/Footer';
import { ProgressBar } from '../components/ProgressBar';
import { config } from '../config';

export function About() {
  return (
    <>
      <Nav />
      <main className="flex-1 py-12 px-4 max-w-3xl mx-auto w-full">
        <header className="mb-10">
          <span className="text-xs text-cyan uppercase" style={{ fontFamily: 'var(--font-label)' }}>
            MANUAL
          </span>
          <h1
            className="mt-2 text-xl sm:text-2xl text-fg leading-relaxed"
            style={{ fontFamily: 'var(--font-pixel)', textShadow: '3px 3px 0 var(--color-magenta)' }}
          >
            ABOUT ALL REWINDS
          </h1>
          <p className="mt-3 text-sm text-secondary">
            A fast, zero-tracking arcade directory of 2026 Rewind, Wrapped, and Year-in-Review pages.
          </p>
        </header>

        <div className="space-y-6">
          <article className="border-4 border-cyan bg-panel p-6 pixel-shadow space-y-2">
            <h2 className="text-sm text-cyan" style={{ fontFamily: 'var(--font-pixel)' }}>
              WHAT IS THIS?
            </h2>
            <p className="text-sm text-secondary leading-relaxed">
              Every December, developer tools, AI apps, and media platforms ship their year-in-review pages. All
              Rewinds collects them in one place so you can find yours quickly and check them off as you go.
            </p>
          </article>

          <article className="border-4 border-yellow bg-panel p-6 pixel-shadow space-y-2">
            <h2 className="text-sm text-yellow" style={{ fontFamily: 'var(--font-pixel)' }}>
              SAVE DATA
            </h2>
            <p className="text-sm text-secondary leading-relaxed">
              Static site, no backend, no analytics, and no cookies. Your visited checklist is saved locally in your
              browser via localStorage.
            </p>
          </article>

          <article className="border-4 border-magenta bg-panel p-6 pixel-shadow space-y-2">
            <h2 className="text-sm text-magenta" style={{ fontFamily: 'var(--font-pixel)' }}>
              OPEN SOURCE
            </h2>
            <p className="text-sm text-secondary leading-relaxed">
              Missing a page?{' '}
              <Link to="/submit" className="text-cyan underline">
                Submit a Rewind
              </Link>{' '}
              or view the source on{' '}
              <a
                href={config.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan underline"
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
