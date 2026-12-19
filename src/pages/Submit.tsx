import { useState } from 'react';
import { buildSubmitIssueUrl } from '../lib/github';
import { Navbar } from '../components/Navbar';
import { ProgressBar } from '../components/ProgressBar';

export function Submit() {
  const [opened, setOpened] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const name = (form.elements.namedItem('name') as HTMLInputElement).value;
    const url = (form.elements.namedItem('url') as HTMLInputElement).value;
    const category = (form.elements.namedItem('category') as HTMLSelectElement).value;

    const title = `Add Rewind: ${name}`;
    const body = `Suggest adding a new Rewind entry:\n\n- **Name:** ${name}\n- **URL:** ${url}\n- **Category:** ${category}\n`;
    window.open(buildSubmitIssueUrl(title, body), '_blank', 'noopener,noreferrer');
    setOpened(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-2xl md:text-3xl font-bold mb-6">Submit a Rewind</h1>
          <p className="mb-6 text-muted">
            Know a year-end Rewind / Wrapped / Year-in-Review page we don&apos;t have yet?
            Open a GitHub issue with the details and we&apos;ll add it.
          </p>
          <p className="mb-6">
            <a
              href="https://github.com/prana/all-rewinds/issues/new?labels=rewind-submission"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Go straight to the issue template{' '}
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </p>
          <form onSubmit={handleSubmit} className="space-y-4 rounded-card border border-border bg-bg p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-1">
                  Name of the Rewind
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full rounded-button border border-border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent/50"
                />
              </div>
              <div>
                <label htmlFor="url" className="block text-sm font-medium mb-1">
                  URL
                </label>
                <input
                  id="url"
                  name="url"
                  type="url"
                  required
                  placeholder="https://example.com/rewind"
                  className="w-full rounded-button border border-border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent/50"
                />
              </div>
            </div>
            <div>
              <label htmlFor="category" className="block text-sm font-medium mb-1">
                Category
              </label>
              <select
                id="category"
                name="category"
                className="w-full rounded-button border border-border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent/50"
              >
                <option value="dev-tools">Dev tools</option>
                <option value="ai">AI</option>
                <option value="learning">Learning</option>
                <option value="finance">Finance</option>
                <option value="media">Media</option>
                <option value="other">Other</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full rounded-button bg-accent px-4 py-2 text-sm font-semibold text-accent-text hover:opacity-90 disabled:opacity-50 disabled:pointer-events-none transition"
            >
              Open GitHub issue
            </button>
          </form>
          {opened && (
            <p className="mt-4 text-sm text-success">
              Issue URL opened in a new tab.
            </p>
          )}
        </div>
      </main>
      <ProgressBar />
    </div>
  );
}
