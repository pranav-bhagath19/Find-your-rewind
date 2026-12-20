import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import rewindsData from '../data/rewinds.json';
import { CATEGORIES, type Category, type Rewind } from '../types';
import { CATEGORY_COLOR_VAR } from '../lib/categoryColors';
import { Nav } from '../components/sections/Nav';
import { Finder, type SortMode } from '../components/sections/Finder';
import { CTA } from '../components/sections/CTA';
import { Footer } from '../components/sections/Footer';
import { ProgressBar } from '../components/ProgressBar';
import { CategoryArt } from '../components/CategoryArt';
import { NotFound } from './NotFound';

const rewinds = rewindsData as Rewind[];

export function CategoryPage() {
  const { category } = useParams<{ category: string }>();
  const [query, setQuery] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('newest');
  const [hideVisited, setHideVisited] = useState(false);

  if (!category || !(category in CATEGORIES)) {
    return <NotFound />;
  }

  const catKey = category as Category;
  const label = CATEGORIES[catKey];
  const color = CATEGORY_COLOR_VAR[catKey];
  const count = rewinds.filter((r) => r.category === catKey).length;

  return (
    <>
      <Nav />
      <main className="flex-1">
        <section className="border-b border-line py-10 sm:py-14">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8">
              <div
                className="flex items-center gap-3 text-xs text-muted uppercase tracking-widest mb-3"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <Link to="/" className="hover:text-accent transition-colors">
                  ← ALL REWINDS
                </Link>
                <span>/</span>
                <span style={{ color }}>{label.toUpperCase()}</span>
              </div>

              <h1
                className="text-4xl sm:text-6xl font-extrabold text-fg uppercase tracking-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {label}.
              </h1>
              <p className="mt-3 text-sm sm:text-base text-muted" style={{ fontFamily: 'var(--font-mono)' }}>
                SECTOR COUNT: {String(count).padStart(2, '0')} INDEXED PAGES
              </p>
            </div>

            <div className="md:col-span-4">
              <CategoryArt category={catKey} className="w-full h-36" />
            </div>
          </div>
        </section>

        <Finder
          rewinds={rewinds}
          query={query}
          onQueryChange={setQuery}
          selectedCategory={catKey}
          onCategoryChange={() => {}}
          sortMode={sortMode}
          onSortChange={setSortMode}
          hideVisited={hideVisited}
          onHideVisitedChange={setHideVisited}
          showCategoryFilter={false}
          showSearchInToolbar
          featuredLayout={false}
          sectionTitle={`${label}.`}
          sectionIndex="SECTOR"
        />

        <CTA />
      </main>
      <Footer />
      <ProgressBar />
    </>
  );
}

export { CategoryPage as Category };
