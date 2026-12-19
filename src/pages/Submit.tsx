import { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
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
    <>
      <Nav />
      <main className="flex-1 py-12 px-4 sm:px-6 max-w-[1200px] mx-auto w-full">
        <header className="mb-8 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-bold text-fg">Submit a Rewind</h1>
          <p className="mt-2 text-sm text-secondary">
            Pre-fill a GitHub issue with the details below and preview how the entry will look in the directory.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <form
              onSubmit={handleSubmit}
              className="rounded-card border border-border bg-surface p-6 space-y-5"
              noValidate
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="rewind-name" className="text-xs font-medium text-secondary">
                    Name
                  </label>
                  <input
                    id="rewind-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                    placeholder="e.g., Spotify Wrapped 2026"
                    className="rounded-input border border-border bg-bg px-3 py-2 text-sm text-fg placeholder:text-muted hover:border-border-hover focus:outline-none focus:border-accent-hover"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="rewind-category" className="text-xs font-medium text-secondary">
                    Category
                  </label>
                  <select
                    id="rewind-category"
                    value={formData.category}
                    onChange={(e) => setFormData((p) => ({ ...p, category: e.target.value as Category }))}
                    className="rounded-input border border-border bg-bg px-3 py-2 text-sm text-fg hover:border-border-hover focus:outline-none focus:border-accent-hover"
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
                  <label htmlFor="rewind-url" className="text-xs font-medium text-secondary">
                    URL
                  </label>
                  {urlValid && (
                    <span className="inline-flex items-center gap-1 text-[11px] text-success" style={{ fontFamily: 'var(--font-mono)' }}>
                      <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                      valid
                    </span>
                  )}
                  {showUrlError && (
                    <span className="inline-flex items-center gap-1 text-[11px] text-danger" style={{ fontFamily: 'var(--font-mono)' }}>
                      <AlertCircle className="w-3 h-3" aria-hidden="true" />
                      must start with https://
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
                  className={`rounded-input border bg-bg px-3 py-2 text-sm text-fg placeholder:text-muted focus:outline-none ${
                    showUrlError ? 'border-danger' : 'border-border hover:border-border-hover focus:border-accent-hover'
                  }`}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="rewind-tagline" className="text-xs font-medium text-secondary">
                  Tagline (optional)
                </label>
                <input
                  id="rewind-tagline"
                  type="text"
                  value={formData.tagline}
                  onChange={(e) => setFormData((p) => ({ ...p, tagline: e.target.value }))}
                  placeholder="Short one-line summary of the year-in-review"
                  className="rounded-input border border-border bg-bg px-3 py-2 text-sm text-fg placeholder:text-muted hover:border-border-hover focus:outline-none focus:border-accent-hover"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-sm text-secondary cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={formData.requiresLogin}
                  onChange={(e) => setFormData((p) => ({ ...p, requiresLogin: e.target.checked }))}
                  className="w-4 h-4 accent-accent"
                />
                <span>Requires account login to view</span>
              </label>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={!formData.name.trim() || !urlValid}
                  className="inline-flex items-center gap-1.5 rounded-button bg-accent px-4 py-2 text-sm font-medium text-accent-text hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Open GitHub Issue →
                </button>
                <a
                  href={`${config.githubUrl}/issues/new?labels=rewind-submission`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-button border border-border bg-bg px-4 py-2 text-sm text-secondary hover:text-fg hover:border-border-hover transition-colors"
                >
                  Blank issue (opens in new tab)
                </a>
              </div>
            </form>

            {opened && (
              <p className="rounded-card border border-success/50 bg-surface p-4 text-sm text-success">
                GitHub issue opened in a new tab. Review the details and submit.
              </p>
            )}
          </div>

          <aside className="lg:col-span-5 space-y-2.5" aria-label="Live card preview">
            <div className="text-xs text-muted" style={{ fontFamily: 'var(--font-mono)' }}>
              preview
            </div>
            <Card rewind={previewRewind} />
          </aside>
        </div>
      </main>
      <Footer />
      <ProgressBar />
    </>
  );
}
