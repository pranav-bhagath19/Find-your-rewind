import { Link } from 'react-router-dom';
import { config } from '../../config';
import { CATEGORIES, type Category } from '../../types';

const CATEGORY_LIST = Object.entries(CATEGORIES) as [Category, string][];

export function Footer() {
  return (
    <footer
      className="pt-16 pb-20"
      style={{
        background: 'linear-gradient(to bottom, transparent, rgba(2, 3, 10, 0.92) 40%)',
      }}
      role="contentinfo"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          <div className="space-y-2">
            <span className="text-base font-semibold text-fg block">All Rewinds</span>
            <p className="text-sm text-secondary">Every Rewind 2026, in one place.</p>
          </div>

          <nav aria-label="Browse">
            <h3 className="text-xs font-medium uppercase tracking-wider text-muted mb-3" style={{ fontFamily: 'var(--font-mono)' }}>
              Browse
            </h3>
            <ul className="space-y-2 text-sm">
              {CATEGORY_LIST.map(([cat, label]) => (
                <li key={cat}>
                  <Link to={`/c/${cat}`} className="text-secondary hover:text-fg transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Project">
            <h3 className="text-xs font-medium uppercase tracking-wider text-muted mb-3" style={{ fontFamily: 'var(--font-mono)' }}>
              Project
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/submit" className="text-secondary hover:text-fg transition-colors">
                  Submit a Rewind
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-secondary hover:text-fg transition-colors">
                  About
                </Link>
              </li>
              <li>
                <a
                  href={config.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary hover:text-fg transition-colors"
                >
                  GitHub (opens in new tab)
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-muted">
          <p>Not affiliated with the companies listed.</p>
          <p style={{ fontFamily: 'var(--font-mono)' }}>All Rewinds 2026</p>
        </div>
      </div>
    </footer>
  );
}
