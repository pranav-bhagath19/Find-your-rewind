import { Link } from 'react-router-dom';
import { Nav } from '../components/sections/Nav';
import { Footer } from '../components/sections/Footer';
import { ProgressBar } from '../components/ProgressBar';
import { Barcode } from '../components/Barcode';
import { config } from '../config';

const SPECS = [
  { key: 'PROJECT', val: 'Find Your Rewind — 2026 Year-in-Review Index' },
  { key: 'ARCHITECTURE', val: 'Static React + TypeScript + Vite + Tailwind CSS v4' },
  { key: 'PERSISTENCE', val: 'Browser localStorage only (zero backend, zero tracking)' },
  { key: 'SOURCE OF TRUTH', val: 'src/data/rewinds.json' },
  { key: 'AFFILIATION', val: 'Independent directory. Not affiliated with any listed company.' },
  { key: 'CONTRIBUTE', val: 'Open a GitHub issue via /submit' },
];

export function About() {
  return (
    <>
      <Nav />
      <main className="flex-1 py-12 sm:py-16">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6">
          <div
            className="text-xs text-accent uppercase tracking-widest mb-2"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <Link to="/" className="text-muted hover:text-accent transition-colors">
              ← FIND YOUR REWIND
            </Link>
            <span className="mx-2 text-muted">/</span>
            <span>SPECIFICATION /// FYR_2026</span>
          </div>

          <h1
            className="text-3xl sm:text-5xl font-extrabold text-fg uppercase tracking-tight mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            About.
          </h1>
          <p className="text-sm sm:text-base text-muted leading-relaxed mb-10 max-w-2xl">
            Every December, developer tools, AI platforms, and coding communities publish their year-in-review pages.
            Find Your Rewind collects them in one technical index so you can find and tick off yours without hunting across bookmarks.
          </p>

          {/* Spec Poster Hairline Table */}
          <div className="panel bg-surface p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-line pb-3 mb-4" style={{ fontFamily: 'var(--font-mono)' }}>
              <span className="text-xs font-bold text-fg uppercase tracking-widest">
                PROJECT SPECIFICATION
              </span>
              <Barcode seed="about-spec-2026" height={18} className="w-20 text-fg/70" />
            </div>

            <dl className="divide-y divide-line">
              {SPECS.map((row) => (
                <div
                  key={row.key}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 items-baseline"
                >
                  <dt
                    className="sm:col-span-4 text-xs text-accent uppercase tracking-widest"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {row.key}
                  </dt>
                  <dd className="sm:col-span-8 text-sm text-fg">
                    {row.val}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 pt-5 border-t border-line flex flex-wrap gap-3">
              <Link
                to="/"
                className="btn-poster btn-poster-accent px-5 py-2.5 text-xs font-bold uppercase tracking-widest"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                BROWSE INDEX ▸
              </Link>
              <a
                href={config.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-poster border border-line-strong bg-ink px-5 py-2.5 text-xs text-fg hover:border-accent uppercase tracking-widest"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                GITHUB REPO ↗
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <ProgressBar />
    </>
  );
}
