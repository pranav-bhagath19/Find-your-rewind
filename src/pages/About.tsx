import { Link } from 'react-router-dom';
import { Nav } from '../components/sections/Nav';
import { Footer } from '../components/sections/Footer';
import { ProgressBar } from '../components/ProgressBar';
import { config } from '../config.ts';
import './About.css';

export function About() {
  return (
    <div className="about-page">
      <Nav />
      <main>
        <section className="about-section">
          <div className="container">
            <header className="section-header">
              <h1>About All Rewinds</h1>
              <p className="subtitle">A community directory of year-end Rewind / Wrapped / Year-in-Review pages</p>
            </header>
            <div className="about-content">
              <article>
                <h2>What is this?</h2>
                <p>
                  All Rewinds is a small directory of year-end Rewind / Wrapped /
                  Year-in-Review pages from different companies. Pick one and open it
                  in a new tab — no backend, no tracking, just links.
                </p>
                <p>
                  Every December, companies release their "year in review" pages.
                  This site collects them in one place so you can find yours quickly.
                </p>
              </article>
              <article>
                <h2>How it works</h2>
                <ul>
                  <li><strong>Browse</strong> — Use categories or search to find rewinds</li>
                  <li><strong>Open</strong> — Click "Open Rewind" to launch the official page</li>
                  <li><strong>Track</strong> — Mark rewinds as visited; your progress saves locally</li>
                </ul>
              </article>
              <article>
                <h2>Submit a Rewind</h2>
                <p>
                  Know a year-end page we're missing? <Link to="/submit">Submit it via GitHub</Link>.
                  We'll review and add it to the directory.
                </p>
              </article>
              <article>
                <h2>Tech stack</h2>
                <p>
                  Built with Vite + React + TypeScript, Tailwind CSS v4, framer-motion,
                  and react-router. Deployed as a static site on Vercel.
                </p>
                <p>
                  Source code: <a href={config.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
                </p>
              </article>
              <article>
                <h2>Disclaimer</h2>
                <p>
                  Not affiliated with the companies listed. All trademarks belong to their respective owners.
                  This is a community project — no data is collected, no tracking, no cookies.
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ProgressBar />
    </div>
  );
}
