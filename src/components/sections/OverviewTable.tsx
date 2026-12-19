import { ExternalLink } from 'lucide-react';
import rewinds from '../../data/rewinds.json';
import { type Rewind } from '../../types';
import { Logo } from '../Logo';
import { CategoryBadge } from '../CategoryBadge';
import '../../sections/compare-axiom/style.css';

const allRewinds = rewinds as Rewind[];

export function OverviewTable() {
  return (
    <div className="compare-axiom-root">
      <section className="compare-section" aria-labelledby="overview-heading">
        <div className="section-inner">
          <div className="intro">
            <h2 id="overview-heading">Login needed or open?</h2>
            <p>
              See at a glance which 2026 Rewinds are publicly viewable and which require signing in to your account.
            </p>
          </div>

          <div
            className="mt-10 rounded-panel border border-border bg-bg-elevated overflow-x-auto"
            style={{ boxShadow: 'var(--shadow-card)' }}
          >
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-border-subtle text-xs text-muted" style={{ fontFamily: 'var(--font-mono)' }}>
                  <th className="py-3.5 px-4 font-medium">REWIND</th>
                  <th className="py-3.5 px-4 font-medium">CATEGORY</th>
                  <th className="py-3.5 px-4 font-medium">ACCESS</th>
                  <th className="py-3.5 px-4 font-medium text-right">LINK</th>
                </tr>
              </thead>
              <tbody>
                {allRewinds.map((item) => {
                  const isPlaceholder = item.url === '#';
                  return (
                    <tr
                      key={item.id}
                      className="border-b border-border-subtle last:border-b-0 hover:bg-surface-hover transition-colors"
                    >
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <Logo url={item.url} name={item.name} size={24} />
                          <span className="font-medium text-fg">{item.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <CategoryBadge category={item.category} />
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className="inline-flex items-center rounded-badge px-2 py-0.5 text-xs"
                          style={{
                            fontFamily: 'var(--font-mono)',
                            background: item.requiresLogin ? 'var(--color-badge-bg)' : 'var(--color-surface-hover)',
                            color: item.requiresLogin ? 'var(--color-badge-text)' : 'var(--color-muted)',
                          }}
                        >
                          {item.requiresLogin ? 'Login required' : 'Open'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        {isPlaceholder ? (
                          <span className="text-xs text-subtle" style={{ fontFamily: 'var(--font-mono)' }}>
                            Placeholder
                          </span>
                        ) : (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${item.name} in a new tab`}
                            className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                          >
                            Open <ExternalLink size={12} aria-hidden="true" />
                          </a>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
