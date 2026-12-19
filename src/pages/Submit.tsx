import { useState } from 'react';
import { buildSubmitIssueUrl } from '../lib/github';
import { Nav } from '../components/sections/Nav';
import { Footer } from '../components/sections/Footer';
import { ProgressBar } from '../components/ProgressBar';
import './Submit.css';

export function Submit() {
  const [opened, setOpened] = useState(false);
  const [formData, setFormData] = useState({ name: '', url: '', category: 'dev-tools' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, url, category } = formData;
    const title = `Add Rewind: ${name}`;
    const body = `Suggest adding a new Rewind entry:\n\n- **Name:** ${name}\n- **URL:** ${url}\n- **Category:** ${category}\n`;
    window.open(buildSubmitIssueUrl(title, body), '_blank', 'noopener,noreferrer');
    setOpened(true);
  };

  return (
    <div className="submit-page">
      <Nav />
      <main>
        <section className="submit-section">
          <div className="container">
            <header className="section-header">
              <h1>Submit a Rewind</h1>
              <p className="subtitle">Know a year-end Rewind / Wrapped / Year-in-Review page we don't have yet? Open a GitHub issue with the details and we'll add it.</p>
            </header>
            <div className="submit-content">
              <div className="github-link-card">
                <a
                  href={`https://github.com/${'prana/all-rewinds'}/issues/new?labels=rewind-submission`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="github-link"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                  </svg>
                  <div>
                    <strong>Open GitHub issue template</strong>
                    <span>Pre-filled with your submission details</span>
                  </div>
                </a>
              </div>
              <form onSubmit={handleSubmit} className="submit-form" noValidate>
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="name">Name of the Rewind</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g., Spotify Wrapped 2026"
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="url">URL</label>
                    <input
                      id="url"
                      name="url"
                      type="url"
                      required
                      value={formData.url}
                      onChange={handleChange}
                      placeholder="https://example.com/rewind"
                    />
                  </div>
                </div>
                <div className="form-field">
                  <label htmlFor="category">Category</label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                  >
                    <option value="dev-tools">Dev Tools</option>
                    <option value="ai">AI</option>
                    <option value="learning">Learning</option>
                    <option value="finance">Finance</option>
                    <option value="media">Media</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <button type="submit" className="submit-btn">Open GitHub Issue</button>
              </form>
              {opened && (
                <p className="success-message">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                  Issue URL opened in a new tab. Fill in any additional details and submit.
                </p>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ProgressBar />
    </div>
  );
}
