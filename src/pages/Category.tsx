import { Link, useParams, useSearchParams } from 'react-router-dom';
import { CATEGORIES, type Category as CategoryType } from '../types';
import { Nav } from '../components/sections/Nav';
import { Finder } from '../components/sections/Finder';
import { CTA } from '../components/sections/CTA';
import { Footer } from '../components/sections/Footer';
import { ProgressBar } from '../components/ProgressBar';

export function Category() {
  const { category } = useParams<{ category: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const validCategory = category && category in CATEGORIES ? (category as CategoryType) : undefined;
  const label = validCategory ? CATEGORIES[validCategory] : 'All';

  const setQuery = (next: string) => {
    const params = new URLSearchParams(searchParams);
    if (next) params.set('q', next);
    else params.delete('q');
    setSearchParams(params, { replace: true });
  };

  return (
    <div className="min-h-screen flex flex-col bg-bg bg-grid-dots relative">
      <div className="pointer-events-none fixed inset-0 bg-noise" aria-hidden="true" />
      <Nav />
      <main className="relative z-10 flex-1">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-12">
          <div className="flex items-center gap-2 text-xs text-muted mb-3" style={{ fontFamily: 'var(--font-mono)' }}>
            <Link to="/" className="hover:text-fg transition">
              HOME
            </Link>
            <span>/</span>
            <span className="text-fg">{label.toUpperCase()}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold text-fg">{label} Rewinds</h1>
          <p className="mt-2 text-sm sm:text-base text-secondary">
            Year-in-review pages in {label.toLowerCase()}.
          </p>
        </div>

        <Finder
          query={query}
          onQueryChange={setQuery}
          activeCategory={validCategory ?? null}
          onCategorySelect={() => {}}
          fixedCategory={validCategory}
          showSearchInToolbar
        />
        <CTA />
      </main>
      <Footer />
      <ProgressBar />
    </div>
  );
}
