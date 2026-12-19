import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import type { Category } from '../types';
import type { Rewind } from '../types';
import rewinds from '../data/rewinds.json';
import { SearchBox } from '../components/SearchBox';
import { FilterChips } from '../components/FilterChips';
import { Card } from '../components/Card';
import { ProgressBar } from '../components/ProgressBar';
import { Navbar } from '../components/Navbar';

export function Home() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);

  const allRewinds = rewinds as Rewind[];

  const filtered = useMemo(() => {
    return allRewinds.filter((r) => {
      const matchesQuery =
        r.name.toLowerCase().includes(query.toLowerCase()) ||
        r.tagline.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = activeCategory === null || r.category === activeCategory;
      return matchesQuery && matchesCategory;
    });
  }, [query, activeCategory]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight">All Rewinds</h1>
            <p className="mt-3 text-muted">Year-end Rewind, Wrapped &amp; Year-in-Review pages from different companies.</p>
          </div>
          <SearchBox value={query} onChange={setQuery} className="mb-6" />
          <FilterChips active={activeCategory} onSelect={setActiveCategory} className="mb-8" />
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-muted">
              No rewinds match your search. Try another term or category.
            </div>
          ) : (
            <ul
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
              role="list"
            >
              {filtered.map((r) => (
                <motion.li
                  key={r.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card rewind={r} />
                </motion.li>
              ))}
            </ul>
          )}
          <p className="mt-8 text-center text-[12px] text-muted">
            {filtered.length} of {allRewinds.length} rewinds shown
          </p>
        </div>
      </main>
      <ProgressBar />
    </div>
  );
}
