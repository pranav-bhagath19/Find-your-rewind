import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CATEGORIES, type Category, type Rewind } from '../types';
import rewinds from '../data/rewinds.json';
import { Nav } from '../components/sections/Nav';
import { Finder } from '../components/sections/Finder';
import { HowItWorks } from '../components/sections/HowItWorks';
import { CTA } from '../components/sections/CTA';
import { Footer } from '../components/sections/Footer';
import { ProgressBar } from '../components/ProgressBar';
import { SearchBox } from '../components/SearchBox';
import { TiltedGridHero } from '../components/ui/tilted-grid-hero';
import { useVisited } from '../contexts/VisitedContext';

export function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const rawCategory = searchParams.get('c');
  const activeCategory: Category | null =
    rawCategory && rawCategory in CATEGORIES ? (rawCategory as Category) : null;
  const { visitedCount } = useVisited();

  const featured = rewinds.filter((r): r is Rewind & { featured: true } => r.featured === true);

  const [tileHeight, setTileHeight] = useState<number>(() =>
    typeof window !== 'undefined' && window.innerWidth < 640 ? 22 : 30,
  );

  useEffect(() => {
    const onResize = () => setTileHeight(window.innerWidth < 640 ? 22 : 30);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const heroImages = useMemo(() => {
    if (featured.length === 0) return [];
    const imgs = featured.map((r) => ({
      src: r.tile ? r.tile : `/tiles/${r.id}.png`,
      alt: r.name,
    }));
    if (imgs.length >= 6) return imgs;
    const repeated: typeof imgs = [];
    while (repeated.length < 6) {
      for (const img of imgs) {
        if (repeated.length >= 6) break;
        repeated.push(img);
      }
    }
    return repeated;
  }, [featured]);

  const setQuery = (next: string) => {
    const params = new URLSearchParams(searchParams);
    if (next) params.set('q', next);
    else params.delete('q');
    setSearchParams(params, { replace: true });
  };

  const setCategory = (cat: Category | null) => {
    const params = new URLSearchParams(searchParams);
    if (cat) params.set('c', cat);
    else params.delete('c');
    setSearchParams(params, { replace: true });
  };

  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (
        (e.key === '/' && !typing) ||
        ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')
      ) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    document.getElementById('rewinds')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToRewind = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Nav />
      <main className="flex-1">
        <TiltedGridHero
          images={heroImages}
          speed={4}
          tileHeight={tileHeight}
          aspectRatio={16 / 9}
          gap={8}
          axis={52}
          curve={75}
          fade={14}
          className="min-h-[640px] w-full"
        >
          <div
            className="relative z-10 flex h-full flex-col items-center justify-between py-10 text-center px-4"
          >
            <div
              className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#06060A] via-transparent to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative z-10 px-6">
              <p className="inline-flex items-center gap-1.5 rounded-badge border border-border bg-surface/90 backdrop-blur-sm px-3 py-1 text-xs text-secondary mb-6" style={{ fontFamily: 'var(--font-mono)' }}>
                <span className="w-1.5 h-1.5 bg-accent-hover" aria-hidden="true" />
                Rewind 2026 · {featured.length} pages
              </p>
              <h1 className="text-3xl sm:text-5xl font-bold leading-[1.1] text-fg mb-4">
                Every Rewind 2026, in one place.
              </h1>
              <p className="text-base text-secondary leading-relaxed max-w-2xl mx-auto">
                Find your year in review from the tools you use. Tick them off as you go.
              </p>
            </div>
            <div
              className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#06060A] via-transparent to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative z-10 px-6 mt-auto mb-8">
              <form
                onSubmit={handleSearchSubmit}
                className="flex flex-col sm:flex-row gap-3 w-full max-w-md"
                role="search"
              >
                <SearchBox
                  ref={searchRef}
                  id="hero-search"
                  value={query}
                  onChange={setQuery}
                  placeholder="Search tools, wrapped, or year-in-review…"
                  showShortcut
                  className="flex-1"
                />
                <button
                  type="button"
                  onClick={() => document.getElementById('rewinds')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex items-center justify-center rounded-button border border-border bg-surface px-4 py-2 text-sm font-medium text-fg hover:border-border-hover hover:bg-surface-raised transition-colors duration-150 shrink-0"
                >
                  Browse all Rewinds
                </button>
              </form>
            </div>
          </div>
        </TiltedGridHero>

        {/* Popular now */}
        <div className="px-4 py-6 border-b border-border bg-surface">
          <p className="px-6 text-[11px] uppercase tracking-wider text-muted mb-3" style={{ fontFamily: 'var(--font-mono)' }}>
            Popular now
          </p>
          <div className="flex flex-wrap gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4">
            {featured.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => scrollToRewind(r.id)}
                className="flex items-center gap-1.5 rounded-badge border border-border bg-surface px-3 py-1.5 text-xs text-secondary hover:text-fg hover:border-border-hover transition-colors duration-150"
              >
                {r.logo && (
                  <img
                    src={r.logo}
                    alt=""
                    width={16}
                    height={16}
                    className="rounded bg-logo-tile object-contain"
                    loading="lazy"
                  />
                )}
                {r.name}
              </button>
            ))}
          </div>
        </div>

        <Finder
          query={query}
          onQueryChange={setQuery}
          activeCategory={activeCategory}
          onCategorySelect={setCategory}
        />
        <HowItWorks />
        <CTA />
      </main>
      <Footer />
      <ProgressBar />
    </>
  );
}
