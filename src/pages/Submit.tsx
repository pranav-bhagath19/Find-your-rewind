import { useMemo, useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { buildSubmitIssueUrl } from '../lib/github';
import { config } from '../config';
import { CATEGORIES, type Category, type Rewind } from '../types';
import { Nav } from '../components/sections/Nav';
import { Footer } from '../components/sections/Footer';
import { ProgressBar } from '../components/ProgressBar';
import { Card } from '../components/Card';

function isValidHttpUrl(val: string): boolean {
  try {
    const u = new URL(val);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

export function Submit() {
  const [opened, setOpened] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    category: 'dev-tools' as Category,
    tagline: '',
    requiresLogin: false,
  });

  const urlTrimmed = formData.url.trim();
  const urlValid = urlTrimmed.length > 0 && isValidHttpUrl(urlTrimmed);
  const showUrlError = urlTrimmed.length > 0 && !urlValid;

  const previewRewind: Rewind = useMemo(
    () => ({
      id: 'preview-card',
      name: formData.name.trim() || 'GitHub Unwrapped 2026',
      url: urlValid ? urlTrimmed : 'https://github.com',
      category: formData.category,
      tagline: formData.tagline.trim() || 'Your commits, pull requests, and coding streaks from 2026.',
      requiresLogin: formData.requiresLogin,
      addedOn: '2026-12-19',
    }),
    [formData, urlTrimmed, urlValid]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !urlValid) return;
    const title = `Add Rewind: ${formData.name.trim()}`;
    const body = [
      'Suggest adding a new Rewind entry:',
      '',
      `- **Name:** ${formData.name.trim()}`,
      `- **URL:** ${urlTrimmed}`,
      `- **Category:** ${formData.category}`,
      `- **Requires Login:** ${formData.requiresLogin ? 'Yes' : 'No'}`,
      formData.tagline.trim() ? `- **Tagline:** ${formData.tagline.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    window.open(buildSubmitIssueUrl(title, body), '_blank', 'noopener,noreferrer');
    setOpened(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-bg bg-grid-dots relative">
      <div className="pointer-events-none fixed inset-0 bg-noise" aria-hidden="true" />
      <Nav />
      <main className="relative z-10 flex-1 py-12 sm:py-16 px-4 sm:px-6 max-w-[1200px] mx-auto w-full">
        <header className="mb-10 max-w-2xl">
          <span
            className="text-xs uppercase tracking-wider text-accent"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            Contribute
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-semibold text-fg">Submit a Rewind</h1>
          <p className="mt-3 text-sm sm:text-base text-secondary">
            Pre-fill a GitHub issue with the details below and preview how the card will render in the directory.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <form
              onSubmit={handleSubmit}
              className="rounded-card border border-border bg-surface p-6 space-y-5"
              noValidate
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="rewind-name"
                    className="text-xs font-medium text-secondary"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    NAME
                  </label>
                  <input
                    id="rewind-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                    placeholder="e.g., Spotify Wrapped 2026"
                    className="rounded-input border border-border bg-bg px-3 py-2 text-sm text-fg placeholder:text-muted hover:border-border-hover focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="rewind-category"
                    className="text-xs font-medium text-secondary"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    CATEGORY
                  </label>
                  <select
                    id="rewind-category"
                    value={formData.category}
                    onChange={(e) => setFormData((p) => ({ ...p, category: e.target.value as Category }))}
                    className="rounded-input border border-border bg-bg px-3 py-2 text-sm text-fg hover:border-border-hover focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    {(Object.entries(CATEGORIES) as [Category, string][]).map(([key, label]) => (
                      <option key={key} value={key}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="rewind-url"
                    className="text-xs font-medium text-secondary"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    URL
                  </label>
                  {urlValid && (
                    <span
                      className="inline-flex items-center gap-1 text-[11px] text-emerald-400"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                      Valid URL
                    </span>
                  )}
                  {showUrlError && (
                    <span
                      className="inline-flex items-center gap-1 text-[11px] text-rose-400"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      <AlertCircle className="w-3 h-3" aria-hidden="true" />
                      Include https://
                    </span>
                  )}
                </div>
                <input
                  id="rewind-url"
                  type="url"
                  required
                  value={formData.url}
                  onChange={(e) => setFormData((p) => ({ ...p, url: e.target.value }))}
                  placeholder="https://example.com/rewind"
                  style={{ fontFamily: 'var(--font-mono)' }}
                  className={`rounded-input border bg-bg px-3 py-2 text-sm text-fg placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent ${
                    showUrlError ? 'border-rose-500/70' : 'border-border hover:border-border-hover'
                  }`}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="rewind-tagline"
                  className="text-xs font-medium text-secondary"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  TAGLINE (OPTIONAL)
                </label>
                <input
                  id="rewind-tagline"
                  type="text"
                  value={formData.tagline}
                  onChange={(e) => setFormData((p) => ({ ...p, tagline: e.target.value }))}
                  placeholder="Short one-line summary of the year-in-review"
                  className="rounded-input border border-border bg-bg px-3 py-2 text-sm text-fg placeholder:text-muted hover:border-border-hover focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <label className="inline-flex items-center gap-2.5 text-sm text-secondary cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={formData.requiresLogin}
                  onChange={(e) => setFormData((p) => ({ ...p, requiresLogin: e.target.checked }))}
                  className="accent-accent"
                />
                <span>Requires account login to view</span>
              </label>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={!formData.name.trim() || !urlValid}
                  className="inline-flex items-center gap-2 rounded-button bg-accent px-4 py-2 text-sm font-medium text-accent-text hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed transition duration-150"
                >
                  Open GitHub Issue ↗
                </button>
                <a
                  href={`${config.githubUrl}/issues/new?labels=rewind-submission`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-button border border-border bg-surface-raised px-4 py-2 text-sm text-secondary hover:text-fg hover:border-border-hover transition"
                >
                  Blank template (opens in new tab)
                </a>
              </div>
            </form>

            {opened && (
              <p className="rounded-card border border-accent/40 bg-accent-soft px-4 py-3 text-sm text-fg">
                GitHub issue opened in a new tab. Review the details and submit!
              </p>
            )}
          </div>

          <aside className="lg:col-span-5 space-y-3" aria-label="Live card preview">
            <div
              className="text-xs uppercase tracking-wider text-muted"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              LIVE CARD PREVIEW
            </div>
            <Card rewind={previewRewind} />
          </aside>
        </div>
      </main>
      <Footer />
      <ProgressBar />
    </div>
  );
}
