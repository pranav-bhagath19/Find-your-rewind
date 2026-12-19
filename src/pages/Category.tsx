import { useParams } from 'react-router-dom';
import { useMemo } from 'react';
import type { Category } from '../types';
import { CATEGORIES } from '../types';
import rewinds from '../data/rewinds.json';
import { Card } from '../components/Card';
import { ProgressBar } from '../components/ProgressBar';
import { Nav } from '../components/sections/Nav';
import { Footer } from '../components/sections/Footer';
import { motion } from 'framer-motion';
import './Category.css';

const allRewinds = rewinds as import('../types').Rewind[];

export function Category() {
  const { category } = useParams<{ category: string }>();
  const active = category as Category | undefined;

  const filtered = useMemo(() => {
    if (!active || !(active in CATEGORIES)) return allRewinds;
    return allRewinds.filter((r) => r.category === active);
  }, [active]);

  const categoryLabel = active ? CATEGORIES[active] : 'All';

  return (
    <div className="category-page">
      <Nav />
      <main>
        <section className="category-header">
          <div className="container">
            <h1>{categoryLabel} Rewinds</h1>
            <p className="subtitle">{filtered.length} rewind{filtered.length !== 1 ? 's' : ''} in this category</p>
          </div>
        </section>
        <section className="category-grid">
          <div className="container">
            {filtered.length === 0 ? (
              <div className="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
                <p>No rewinds in this category yet.</p>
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
          </div>
        </section>
      </main>
      <Footer />
      <ProgressBar />
    </div>
  );
}
