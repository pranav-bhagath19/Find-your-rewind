import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import rewindsData from '../data/rewinds.json';
import { CATEGORIES, type Category, type Rewind } from '../types';
import { Nav } from '../components/sections/Nav';
import { Hero } from '../components/sections/Hero';
import { Finder, type SortMode } from '../components/sections/Finder';
import { TornPaperDivider } from '../components/TornPaperDivider';
import { HowItWorks } from '../components/sections/HowItWorks';
import { CTA } from '../components/sections/CTA';
import { Footer } from '../components/sections/Footer';
import { ProgressBar } from '../components/ProgressBar';

const rewinds = rewindsData as Rewind[];

export function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortMode, setSortMode] = useState<SortMode>('newest');
  const [hideVisited, setHideVisited] = useState(false);

  const query = searchParams.get('q') ?? '';
  const rawCategory = searchParams.get('c');
  const selectedCategory: Category | 'all' =
    rawCategory && rawCategory in CATEGORIES ? (rawCategory as Category) : 'all';

  const setQuery = (next: string) => {
    const params = new URLSearchParams(searchParams);
    if (next) params.set('q', next);
    else params.delete('q');
    setSearchParams(params, { replace: true });
  };

  const setCategory = (cat: Category | 'all') => {
    const params = new URLSearchParams(searchParams);
    if (cat !== 'all') params.set('c', cat);
    else params.delete('c');
    setSearchParams(params, { replace: true });
  };

  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero rewinds={rewinds} query={query} onQueryChange={setQuery} />
        <Finder
          rewinds={rewinds}
          query={query}
          onQueryChange={setQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setCategory}
          sortMode={sortMode}
          onSortChange={setSortMode}
          hideVisited={hideVisited}
          onHideVisitedChange={setHideVisited}
          featuredLayout
          sectionTitle="Featured."
          sectionIndex="01 / 03"
        />
        <TornPaperDivider />
        <HowItWorks />
        <CTA />
      </main>
      <Footer />
      <ProgressBar />
    </>
  );
}
