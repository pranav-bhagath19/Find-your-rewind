import { useMemo, useState } from 'react';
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
      <main className="flex-1 py-12 px-4 max-w-[1200px] mx-auto w-full">
        <header className="mb-10 max-w-2xl">
          <span className="text-xs text-cyan uppercase" style={{ fontFamily: 'var(--font-label)' }}>
            NEW CARTRIDGE
          </span>
          <h1
            className="mt-2 text-xl sm:text-2xl text-fg leading-relaxed"
            style={{ fontFamily: 'var(--font-pixel)', textShadow: '3px 3px 0 var(--color-magenta)' }}
          >
            SUBMIT A REWIND
          </h1>
          <p className="mt-3 text-sm text-secondary">
            Enter the details below to pre-fill a GitHub issue and preview how your card will look.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <form
              onSubmit={handleSubmit}
              className="border-4 border-border-bright bg-panel p-6 pixel-shadow space-y-5"
              noValidate
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="rewind-name" className="text-xs text-yellow uppercase" style={{ fontFamily: 'var(--font-label)' }}>
                    NAME
                  </label>
                  <input
                    id="rewind-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                    placeholder="e.g., Spotify Wrapped 2026"
                    className="border-2 border-border-bright bg-bg px-3 py-2 text-sm text-fg placeholder:text-muted"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="rewind-category" className="text-xs text-yellow uppercase" style={{ fontFamily: 'var(--font-label)' }}>
                    CATEGORY
                  </label>
                  <select
                    id="rewind-category"
                    value={formData.category}
                    onChange={(e) => setFormData((p) => ({ ...p, category: e.target.value as Category }))}
                    className="border-2 border-border-bright bg-bg px-3 py-2 text-sm text-fg"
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
                  <label htmlFor="rewind-url" className="text-xs text-yellow uppercase" style={{ fontFamily: 'var(--font-label)' }}>
                    URL
                  </label>
                  {urlValid && (
                    <span className="text-[11px] text-green uppercase" style={{ fontFamily: 'var(--font-label)' }}>
                      VALID URL
                    </span>
                  )}
                  {showUrlError && (
                    <span className="text-[11px] text-magenta uppercase" style={{ fontFamily: 'var(--font-label)' }}>
                      INCLUDE HTTPS://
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
                  className={`border-2 bg-bg px-3 py-2 text-sm text-fg placeholder:text-muted ${
                    showUrlError ? 'border-magenta' : 'border-border-bright'
                  }`}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="rewind-tagline" className="text-xs text-yellow uppercase" style={{ fontFamily: 'var(--font-label)' }}>
                  TAGLINE (OPTIONAL)
                </label>
                <input
                  id="rewind-tagline"
                  type="text"
                  value={formData.tagline}
                  onChange={(e) => setFormData((p) => ({ ...p, tagline: e.target.value }))}
                  placeholder="Short one-line summary of the year-in-review"
                  className="border-2 border-border-bright bg-bg px-3 py-2 text-sm text-fg placeholder:text-muted"
                />
              </div>

              <label className="inline-flex items-center gap-2.5 text-sm text-secondary cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={formData.requiresLogin}
                  onChange={(e) => setFormData((p) => ({ ...p, requiresLogin: e.target.checked }))}
                  className="w-4 h-4 accent-yellow"
                />
                <span>Requires account login to view</span>
              </label>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={!formData.name.trim() || !urlValid}
                  className="pixel-btn px-4 py-2.5 bg-green text-bg border-2 border-border-bright text-xs disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ fontFamily: 'var(--font-pixel)' }}
                >
                  SUBMIT ▶
                </button>
                <a
                  href={`${config.githubUrl}/issues/new?labels=rewind-submission`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-btn px-4 py-2.5 bg-panel-raised text-fg border-2 border-border-bright text-xs"
                  style={{ fontFamily: 'var(--font-label)' }}
                >
                  BLANK ISSUE (NEW TAB)
                </a>
              </div>
            </form>

            {opened && (
              <p className="border-2 border-green bg-panel p-4 text-sm text-green">
                GitHub issue opened in a new tab. Review the details and submit!
              </p>
            )}
          </div>

          <aside className="lg:col-span-5 space-y-3" aria-label="Live card preview">
            <div className="text-xs text-cyan uppercase" style={{ fontFamily: 'var(--font-label)' }}>
              LIVE PREVIEW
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
