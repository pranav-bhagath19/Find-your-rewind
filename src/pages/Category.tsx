import { useParams } from 'react-router-dom';
import { useMemo } from 'react';
import type { Category } from '../types';
import { CATEGORIES } from '../types';
import type { Rewind } from '../types';
import rewinds from '../data/rewinds.json';
import { Card } from '../components/Card';
import { ProgressBar } from '../components/ProgressBar';
import { motion } from 'framer-motion';
import { Navbar } from '../components/Navbar';

export function Category() {
  const { category } = useParams<{ category: string }>();
  const active = category as Category | undefined;

  const allRewinds = rewinds as Rewind[];

  const filtered = useMemo(() => {
    if (!active || !(active in CATEGORIES)) return allRewinds;
    return allRewinds.filter((r) => r.category === active);
  }, [active]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-bold">
              {active ? CATEGORIES[active] : 'All'} Rewinds
            </h1>
            <p className="mt-2 text-muted">
              {filtered.length} rewind{filtered.length !== 1 ? 's' : ''} in this category
            </p>
          </div>
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-muted">No rewinds in this category yet.</div>
          ) : (
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" role="list">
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
      </main>
      <ProgressBar />
    </div>
  );
}
