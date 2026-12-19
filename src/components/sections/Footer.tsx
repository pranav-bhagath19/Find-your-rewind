import { Link } from 'react-router-dom';
import { config } from '../../config';
import { CATEGORIES, type Category } from '../../types';

const CATEGORY_LIST = Object.entries(CATEGORIES) as [Category, string][];

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg pb-24" role="contentinfo">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="space-y-2">
            <Link to="/" className="inline-flex items-center gap-2 font-semibold text-fg">
              <span>All Rewinds</span>
            </Link>
            <p className="text-sm text-muted">Every Rewind 2026, in one place.</p>
          </div>

          <nav aria-label="Browse">
            <h3
              className="text-xs uppercase tracking-wider text-muted mb-3"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              Browse
            </h3>
            <ul className="space-y-2 text-sm">
              {CATEGORY_LIST.map(([cat, label]) => (
                <li key={cat}>
                  <Link to={`/c/${cat}`} className="text-secondary hover:text-fg transition">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Project">
            <h3
              className="text-xs uppercase tracking-wider text-muted mb-3"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              Project
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/submit" className="text-secondary hover:text-fg transition">
                  Submit a Rewind
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-secondary hover:text-fg transition">
                  About
                </Link>
              </li>
              <li>
                <a
                  href={config.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary hover:text-fg transition"
                >
                  GitHub (opens in new tab)
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-muted">
          <p>Not affiliated with the companies listed.</p>
          <p style={{ fontFamily: 'var(--font-mono)' }}>All Rewinds 2026</p>
        </div>
      </div>
    </footer>
  );
}
