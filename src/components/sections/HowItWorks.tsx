import { useEffect, useState } from 'react';
import { ExternalLink, Search, CheckSquare } from 'lucide-react';
import '../../sections/challenges-at-petabyte-scale/style.css';

const steps = [
  {
    step: '01',
    title: 'Find your Rewind.',
    description:
      'Browse by category or search by tool name to discover year-in-review pages from the apps and services you use.',
    icon: Search,
    tag: 'DISCOVER',
  },
  {
    step: '02',
    title: 'Open in one click.',
    description:
      'Launch any official Rewind or Wrapped page in a new tab. See upfront whether an account login is required.',
    icon: ExternalLink,
    tag: 'LAUNCH',
  },
  {
    step: '03',
    title: 'Tick it off locally.',
    description:
      'Mark each Rewind as visited. Your checklist saves automatically in your browser with zero tracking or sign-ups.',
    icon: CheckSquare,
    tag: 'TRACK',
  },
];

export function HowItWorks() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const timer = window.setInterval(() => setActive((i) => (i + 1) % 3), 3000);
    return () => window.clearInterval(timer);
  }, []);

  const scrollToFinder = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById('finder')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="challenges-at-petabyte-scale-root">
      <section className="challenges" aria-labelledby="how-it-works-heading">
        <div className="container">
          <header>
            <h2 id="how-it-works-heading">
              <span>Three steps to</span>
              <span>your year in review.</span>
            </h2>
            <p>
              Every December, tools and platforms release their year-in-review pages. All Rewinds collects them in one
              clean directory so you never miss one.
            </p>
            <a href="#finder" onClick={scrollToFinder}>
              Browse Rewinds
              <span className="arrow" aria-hidden="true">
                <span>→</span>
                <span>→</span>
              </span>
            </a>
          </header>

          <div className="cards">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <article
                  key={s.step}
                  className={active === i ? 'active' : ''}
                  onMouseEnter={() => setActive(i)}
                >
                  <div className="visual">
                    <div className="frame">
                      <div
                        className="inner"
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          padding: '20px',
                          height: '100%',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '12px',
                            color: 'var(--color-muted)',
                          }}
                        >
                          <span>STEP_{s.step}</span>
                          <span style={{ color: 'var(--color-badge-text)' }}>{s.tag}</span>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flex: 1,
                          }}
                        >
                          <div
                            style={{
                              width: 56,
                              height: 56,
                              borderRadius: 10,
                              border: '1px solid var(--color-border)',
                              background: 'var(--color-card-bg)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: 'var(--color-accent)',
                            }}
                          >
                            <Icon size={24} aria-hidden="true" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="fade" />
                  </div>
                  <div className="copy">
                    <h3>{s.title}</h3>
                    <p>{s.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
