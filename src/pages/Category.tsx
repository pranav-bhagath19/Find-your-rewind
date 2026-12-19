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
    <>
      <Nav />
      <main className="flex-1">
        <div className="max-w-[1200px] mx-auto px-4 pt-12">
          <div className="flex items-center gap-2 text-xs text-cyan uppercase mb-3" style={{ fontFamily: 'var(--font-label)' }}>
            <Link to="/" className="hover:text-fg">
              HOME
            </Link>
            <span>/</span>
            <span className="text-fg">{label}</span>
          </div>
          <h1
            className="text-xl sm:text-2xl text-fg leading-relaxed"
            style={{ fontFamily: 'var(--font-pixel)', textShadow: '3px 3px 0 var(--color-magenta)' }}
          >
            {label.toUpperCase()} REWINDS
          </h1>
          <p className="mt-2 text-sm text-secondary">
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
    </>
  );
}
