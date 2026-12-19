import { Link } from 'react-router-dom';
import rewinds from '../../data/rewinds.json';
import { CATEGORIES, type Category, type Rewind } from '../../types';
import '../../sections/no-data-left-behind/style.css';

const allRewinds = rewinds as Rewind[];

const CATEGORY_DESCRIPTIONS: Record<Category, string> = {
  'dev-tools': 'Code editors, Git hosting, cloud platforms, and developer productivity recaps.',
  ai: 'AI assistants, image & code generators, and LLM platforms.',
  learning: 'Language apps, courses, reading trackers, and study platforms.',
  finance: 'Personal finance, investing, banking, and budgeting year-in-review pages.',
  media: 'Music, podcasts, streaming video, books, and gaming wraps.',
  other: 'Fitness, social, and miscellaneous annual recaps.',
};

export function CategoriesSection() {
  const entries = (Object.entries(CATEGORIES) as [Category, string][]).map(([key, label]) => {
    const items = allRewinds.filter((r) => r.category === key);
    return {
      key,
      label,
      count: items.length,
      loginCount: items.filter((r) => r.requiresLogin).length,
      description: CATEGORY_DESCRIPTIONS[key],
    };
  });

  return (
    <div className="no-data-left-behind-root">
      <section id="no-data-section" aria-labelledby="categories-heading">
        <div className="section-inner">
          <div className="intro">
            <h2 id="categories-heading" style={{ fontSize: '40px', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1.1 }}>
              Browse by category.
            </h2>
            <div className="description">
              <p>
                Jump straight into a focused category view to explore developer tools, AI apps, learning platforms,
                finance, media, and more.
              </p>
            </div>
            <Link className="learn" to="/c/dev-tools">
              Explore Dev Tools
              <span className="arrows" aria-hidden="true">
                <span>→</span>
                <span>→</span>
              </span>
            </Link>
          </div>

          <div className="illustration revealed">
            <div className="frame">
              <div className="table">
                <div className="toolbar">
                  <span className="breadcrumb">
                    <span>Categories</span>
                    <span>/</span>
                    <strong>all-rewinds-2026</strong>
                  </span>
                  <div className="tools">
                    <span className="summary">{entries.length} Categories · {allRewinds.length} Rewinds</span>
                  </div>
                </div>

                <div className="table-head grid" style={{ gridTemplateColumns: '32px 2fr 90px 110px 90px' }}>
                  <span />
                  <span>Category</span>
                  <span>Rewinds</span>
                  <span>Login needed</span>
                  <span>Route</span>
                </div>

                <div>
                  {entries.map((cat, i) => (
                    <Link
                      key={cat.key}
                      to={`/c/${cat.key}`}
                      className="dataset grid"
                      style={{
                        '--delay': `${0.08 + i * 0.04}s`,
                        gridTemplateColumns: '32px 2fr 90px 110px 90px',
                        textDecoration: 'none',
                      } as React.CSSProperties}
                    >
                      <span className="layer" aria-hidden="true">◇</span>
                      <span className="dataset-info">
                        <span className="dataset-name">{cat.label}</span>
                        <span className="dataset-desc">{cat.description}</span>
                      </span>
                      <span>{cat.count}</span>
                      <span>{cat.loginCount}</span>
                      <span className="muted" style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
                        /c/{cat.key} →
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
