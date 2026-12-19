import { Link } from 'react-router-dom';
import { config } from '../../config';

type LinkItem = readonly [string, string];

const groups = {
  Browse: [
    ['Dev Tools', '/c/dev-tools'],
    ['AI', '/c/ai'],
    ['Learning', '/c/learning'],
    ['Finance', '/c/finance'],
    ['Media', '/c/media'],
    ['Other', '/c/other'],
  ] as readonly LinkItem[],
  Project: [
    ['Submit a Rewind', '/submit'],
    ['About', '/about'],
    ['GitHub', config.githubUrl],
  ] as readonly LinkItem[],
};

const policies: readonly LinkItem[] = [
  ['Not affiliated with the companies listed', '#'],
];

function SourceLink({ item, className, external }: { item: LinkItem; className: string; external?: boolean }) {
  const [label, path] = item;
  const isExternal = external || path.startsWith('https:') || path.startsWith('http:');
  return (
    <a
      className={className}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      href={path}
    >
      {label}
    </a>
  );
}

function LinkGroup({ name }: { name: keyof typeof groups }) {
  return (
    <nav className="footer-links" aria-label={name}>
      <div className="footer-title">{name}</div>
      {groups[name].map((item, idx) => (
        <SourceLink
          key={idx}
          item={item}
          className="footer-link"
          external={item[1].startsWith('http')}
        />
      ))}
    </nav>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer-root" role="contentinfo">
      <div className="footer-container">
        <div className="logo-row">
          <Link to="/" className="footer-logo" aria-label="All Rewinds home">
            <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
              <circle cx="16" cy="16" r="15" fill="var(--color-accent)" />
              <text x="16" y="22" text-anchor="middle" fill="var(--color-accent-text)" font-size="16" font-weight="bold">↻</text>
            </svg>
            <span>All Rewinds</span>
          </Link>
        </div>
        <div className="footer-grid">
          <div className="company-column">
            <LinkGroup name="Browse" />
            <LinkGroup name="Project" />
          </div>
        </div>
        <div className="footer-bottom">
          <nav className="policy-links" aria-label="Legal">
            {policies.map((item, idx) => (
              <SourceLink key={idx} item={item} className="policy-link" external={item[1].startsWith('http')} />
            ))}
          </nav>
          <p className="copyright">All Rewinds · Community project · {year}</p>
        </div>
      </div>
    </footer>
  );
}
