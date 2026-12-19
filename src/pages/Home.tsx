import { useSearchParams } from 'react-router-dom';
import { CATEGORIES, type Category } from '../types';
import { Nav } from '../components/sections/Nav';
import { Hero } from '../components/sections/Hero';
import { Finder } from '../components/sections/Finder';
import { HowItWorks } from '../components/sections/HowItWorks';
import { CTA } from '../components/sections/CTA';
import { Footer } from '../components/sections/Footer';
import { ProgressBar } from '../components/ProgressBar';

export function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const rawCategory = searchParams.get('c');
  const activeCategory: Category | null =
    rawCategory && rawCategory in CATEGORIES ? (rawCategory as Category) : null;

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

  return (
    <div className="min-h-screen flex flex-col bg-bg bg-grid-dots relative">
      <div className="pointer-events-none fixed inset-0 bg-noise" aria-hidden="true" />
      <Nav />
      <main className="relative z-10 flex-1">
        <Hero
          query={query}
          onQueryChange={setQuery}
          activeCategory={activeCategory}
          onCategorySelect={setCategory}
        />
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
    </div>
  );
}
