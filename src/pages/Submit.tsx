import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { CATEGORIES, type Category, type Rewind } from '../types';
import { config } from '../config';
import { buildSubmitIssueUrl } from '../lib/github';
import { Nav } from '../components/sections/Nav';
import { Footer } from '../components/sections/Footer';
import { ProgressBar } from '../components/ProgressBar';
import { Card } from '../components/Card';

const CATEGORY_ENTRIES = Object.entries(CATEGORIES) as [Category, string][];

function isValidUrl(raw: string): boolean {
  try {
    const u = new URL(raw);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

export function Submit() {
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [category, setCategory] = useState<Category>('dev-tools');
  const [tagline, setTagline] = useState('');
  const [requiresLogin, setRequiresLogin] = useState(false);

  const urlValid = isValidUrl(url.trim());
  const canSubmit = name.trim().length > 0 && urlValid;

  const rawName = name.trim() || 'GitHub — Unwrapped 2026';
  const parts = rawName.split(' — ');
  const previewRewind: Rewind = {
    id: 'preview-card',
    name: rawName,
    brand: parts.length > 1 ? parts[0] : 'GITHUB',
    title: parts.length > 1 ? parts.slice(1).join(' — ') : rawName,
    url: urlValid ? url.trim() : 'https://github.com',
    category,
    tagline: tagline.trim() || 'Your commits, pull requests, and coding streaks from 2026.',
    requiresLogin,
    addedOn: '2026-12-20',
  };

  const issueHref = canSubmit
    ? buildSubmitIssueUrl(
        `Submit Rewind: ${name.trim()}`,
        [
          `**Name:** ${name.trim()}`,
          `**URL:** ${url.trim()}`,
          `**Category:** ${CATEGORIES[category]}`,
          `**Tagline:** ${tagline.trim() || 'N/A'}`,
          `**Requires login:** ${requiresLogin ? 'Yes' : 'No'}`,
        ].join('\n'),
      )
    : `${config.githubUrl}/issues/new`;

  return (
    <>
      <Nav />
      <main className="flex-1 py-12 sm:py-16">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div
            className="text-xs text-accent uppercase tracking-widest mb-2"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <Link to="/" className="text-muted hover:text-accent transition-colors">
              ← FIND YOUR REWIND
            </Link>
            <span className="mx-2 text-muted">/</span>
            <span>DATA CARD /// SUBMIT</span>
          </div>

          <h1
            className="text-3xl sm:text-5xl font-extrabold text-fg uppercase tracking-tight mb-3"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Submit a Rewind.
          </h1>
          <p className="text-sm sm:text-base text-muted max-w-2xl mb-10">
            Pre-fill a GitHub issue with the details below and preview how the entry card will render in the index.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* DATA CARD Form */}
            <div className="lg:col-span-6 panel bg-surface p-6">
              <div className="flex items-center justify-between border-b border-line pb-3 mb-5" style={{ fontFamily: 'var(--font-mono)' }}>
                <span className="text-sm font-bold text-fg uppercase">DATA CARD // INPUT</span>
                <span className="text-xs text-accent">+</span>
              </div>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="submit-name"
                    className="block text-xs text-muted uppercase tracking-wider mb-1.5"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    NAME *
                  </label>
                  <input
                    id="submit-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., GitHub — Unwrapped 2026"
                    className="w-full bg-ink border border-line px-3 py-2.5 text-sm text-fg placeholder:text-muted/60 focus:border-accent focus:outline-none"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="submit-category"
                    className="block text-xs text-muted uppercase tracking-wider mb-1.5"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    CATEGORY *
                  </label>
                  <select
                    id="submit-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Category)}
                    className="w-full bg-ink border border-line px-3 py-2.5 text-sm text-fg focus:border-accent focus:outline-none"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {CATEGORY_ENTRIES.map(([key, label]) => (
                      <option key={key} value={key}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5" style={{ fontFamily: 'var(--font-mono)' }}>
                    <label
                      htmlFor="submit-url"
                      className="text-xs text-muted uppercase tracking-wider"
                    >
                      URL *
                    </label>
                    {url.trim().length > 0 && (
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] ${
                          urlValid ? 'text-visited' : 'text-accent'
                        }`}
                      >
                        {urlValid ? (
                          <>
                            <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                            VALID HTTPS/HTTP
                          </>
                        ) : (
                          <>
                            <AlertCircle className="w-3 h-3" aria-hidden="true" />
                            INVALID URL
                          </>
                        )}
                      </span>
                    )}
                  </div>
                  <input
                    id="submit-url"
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://example.com/rewind-2026"
                    className="w-full bg-ink border border-line px-3 py-2.5 text-sm text-fg placeholder:text-muted/60 focus:border-accent focus:outline-none"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="submit-tagline"
                    className="block text-xs text-muted uppercase tracking-wider mb-1.5"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    TAGLINE
                  </label>
                  <input
                    id="submit-tagline"
                    type="text"
                    value={tagline}
                    onChange={(e) => setTagline(e.target.value)}
                    placeholder="Short one-line summary of the year-in-review"
                    className="w-full bg-ink border border-line px-3 py-2.5 text-sm text-fg placeholder:text-muted/60 focus:border-accent focus:outline-none"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  />
                </div>

                <label
                  className="flex items-center gap-2.5 pt-1 text-xs text-fg uppercase tracking-wider cursor-pointer"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  <input
                    type="checkbox"
                    checked={requiresLogin}
                    onChange={(e) => setRequiresLogin(e.target.checked)}
                    className="w-4 h-4 accent-accent"
                  />
                  REQUIRES ACCOUNT LOGIN TO VIEW
                </label>

                <div className="pt-3 flex flex-wrap gap-3">
                  <a
                    href={issueHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open pre-filled GitHub issue (opens in new tab)"
                    className={`btn-poster inline-flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-widest ${
                      canSubmit
                        ? 'btn-poster-accent'
                        : 'border border-line text-muted bg-ink pointer-events-none opacity-60'
                    }`}
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    <span>OPEN GITHUB ISSUE ▸</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={`${config.githubUrl}/issues/new`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-poster border border-line-strong bg-ink px-4 py-3 text-xs text-fg hover:border-accent uppercase tracking-widest"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    BLANK ISSUE ↗
                  </a>
                </div>
              </div>
            </div>

            {/* Live Card Preview */}
            <div className="lg:col-span-6">
              <div
                className="text-xs text-muted uppercase tracking-widest mb-3"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                LIVE PREVIEW /// CARD RENDER
              </div>
              <Card rewind={previewRewind} index={0} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <ProgressBar />
    </>
  );
}
