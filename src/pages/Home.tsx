import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import type { Category } from '../types';
import type { Rewind } from '../types';
import rewinds from '../data/rewinds.json';
import { SearchBox } from '../components/SearchBox';
import { FilterChips } from '../components/FilterChips';
import { Card } from '../components/Card';
import { ProgressBar } from '../components/ProgressBar';
import { Nav } from '../components/sections/Nav';
import { Hero } from '../components/sections/Hero';
import { HowItWorks } from '../components/sections/HowItWorks';
import { CTA } from '../components/sections/CTA';
import { Footer } from '../components/sections/Footer';
import { useVisited } from '../contexts/VisitedContext';
import './Home.css';

const allRewinds = rewinds as Rewind[];

type SortOption = 'newest' | 'az';

export function Home() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [hideVisited, setHideVisited] = useState(false);
  const { isVisited } = useVisited();
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const q = searchParams.get('q');
    if (q) setQuery(q);
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setSearchParams({ q: query.trim() });
    } else {
      setSearchParams({});
    }
    setActiveCategory(null);
  };

  const filtered = useMemo(() => {
    let result = allRewinds.filter((r) => {
      const matchesQuery =
        r.name.toLowerCase().includes(query.toLowerCase()) ||
        r.tagline.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = activeCategory === null || r.category === activeCategory;
      const matchesVisited = !hideVisited || !isVisited(r.id);
      return matchesQuery && matchesCategory && matchesVisited;
    });

    // Sort
    result.sort((a, b) => {
      if (sortBy === 'az') {
        return a.name.localeCompare(b.name);
      }
      // newest: by addedOn descending (fallback to name)
      const dateA = new Date(a.addedOn).getTime();
      const dateB = new Date(b.addedOn).getTime();
      if (dateA !== dateB) return dateB - dateA;
      return a.name.localeCompare(b.name);
    });

    return result;
  }, [query, activeCategory, sortBy, hideVisited, isVisited]);

  const handleCategorySelect = (cat: Category | null) => {
    setActiveCategory(cat);
    if (cat) {
      setSearchParams({ c: cat });
    } else {
      const params = new URLSearchParams(searchParams);
      params.delete('c');
      setSearchParams(params);
    }
  };

  return (
    <div className="home-page">
      <Nav />
      <Hero />
      <section className="rewind-grid-section" aria-labelledby="rewind-grid-title">
        <div className="container">
          <div className="section-header">
            <h2 id="rewind-grid-title">All Rewinds 2026</h2>
            <p className="section-subtitle">
              {allRewinds.length} year-in-review pages from the tools you use
            </p>
          </div>
          <form onSubmit={handleSearch} className="search-form" role="search">
            <SearchBox value={query} onChange={setQuery} />
            <button type="submit" className="search-submit-btn" aria-label="Search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </button>
          </form>
          <FilterChips active={activeCategory} onSelect={handleCategorySelect} />
          <div className="grid-controls">
            <div className="sort-control">
              <label htmlFor="sort-by" className="sr-only">Sort by</label>
              <select
                id="sort-by"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="sort-select"
              >
                <option value="newest">Newest</option>
                <option value="az">A–Z</option>
              </select>
            </div>
            <label className="hide-visited-toggle">
              <input
                type="checkbox"
                checked={hideVisited}
                onChange={(e) => setHideVisited(e.target.checked)}
              />
              <span className="toggle-slider"></span>
              <span>Hide visited</span>
            </label>
          </div>
          {filtered.length === 0 ? (
            <div className="empty-state">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
              <p>No rewinds match your search. Try another term or category.</p>
            </div>
          ) : (
            <ul className="rewind-grid" role="list">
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
          <p className="results-count">
            {filtered.length} of {allRewinds.length} rewinds shown
          </p>
        </div>
      </section>
      <HowItWorks />
      <CTA />
      <Footer />
      <ProgressBar />
    </div>
  );
}
