import { Link } from 'react-router-dom';
import { CATEGORIES, type Category } from '../../types';
import { CATEGORY_COLOR_VAR } from '../../lib/categoryColors';
import { config } from '../../config';
import { Barcode } from '../Barcode';

const CATEGORY_ENTRIES = Object.entries(CATEGORIES) as [Category, string][];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-bg pb-16" aria-label="Footer">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-10 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-line">
          <div className="md:col-span-5 flex flex-col justify-between gap-4">
            <div>
              <div
                className="text-lg font-bold text-fg uppercase"
                style={{ fontFamily: 'var(--font-pixel)' }}
              >
                FIND YOUR REWIND
              </div>
              <p className="mt-2 text-xs text-muted max-w-sm leading-relaxed">
                A developer index of 2026 Rewind, Wrapped, and Year-in-Review experiences.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Barcode seed="footer-ar-2026" height={20} className="w-24 text-fg/70" />
              <span className="text-[10px] text-muted uppercase tracking-widest" style={{ fontFamily: 'var(--font-mono)' }}>
                Not affiliated with the companies listed.
              </span>
            </div>
          </div>

          <div className="md:col-span-3" style={{ fontFamily: 'var(--font-mono)' }}>
            <h3 className="text-xs font-bold text-accent uppercase tracking-widest mb-3">
              BROWSE
            </h3>
            <ul className="space-y-2 text-xs text-muted">
              {CATEGORY_ENTRIES.map(([key, label]) => (
                <li key={key}>
                  <Link
                    to={`/c/${key}`}
                    className="hover:text-fg transition-colors inline-flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 inline-block" style={{ backgroundColor: CATEGORY_COLOR_VAR[key] }} aria-hidden="true" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4" style={{ fontFamily: 'var(--font-mono)' }}>
            <h3 className="text-xs font-bold text-accent uppercase tracking-widest mb-3">
              PROJECT
            </h3>
            <ul className="space-y-2 text-xs text-muted">
              <li>
                <Link to="/submit" className="hover:text-fg transition-colors">
                  Submit a Rewind
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-fg transition-colors">
                  About
                </Link>
              </li>
              <li>
                <a
                  href={config.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-fg transition-colors"
                >
                  GitHub (opens in new tab) ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom ruled strip */}
        <div
          className="pt-4 flex flex-wrap items-center justify-between gap-3 text-[11px] text-muted uppercase tracking-widest"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          <span>FIND YOUR REWIND +</span>
          <span>REF: FYR_2026</span>
          <span>REWIND 2026</span>
        </div>
      </div>
    </footer>
  );
}
