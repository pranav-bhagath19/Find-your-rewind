import { Link, useParams } from 'react-router-dom';
import type { Category as CategoryType } from '../types';
import { CATEGORIES } from '../types';
import { Nav } from '../components/sections/Nav';
import { Finder } from '../components/sections/Finder';
import { Footer } from '../components/sections/Footer';
import { ProgressBar } from '../components/ProgressBar';

export function Category() {
  const { category } = useParams<{ category: string }>();
  const validCategory = category && category in CATEGORIES ? (category as CategoryType) : undefined;
  const categoryLabel = validCategory ? CATEGORIES[validCategory] : 'All';

  return (
    <div className="min-h-screen flex flex-col bg-bg text-fg">
      <Nav />
      <main className="flex-1">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          <div className="flex items-center gap-2 text-xs text-muted mb-4" style={{ fontFamily: 'var(--font-mono)' }}>
            <Link to="/" className="hover:text-fg transition">
              HOME
            </Link>
            <span>/</span>
            <span className="text-fg">{categoryLabel.toUpperCase()}</span>
          </div>
          <h1 className="text-4xl font-medium tracking-tight text-fg">{categoryLabel} Rewinds</h1>
        </div>

        <Finder
          fixedCategory={validCategory}
          title={`${categoryLabel} 2026`}
          subtitle={`Browse all ${categoryLabel.toLowerCase()} year-in-review pages and track your progress.`}
        />
      </main>
      <Footer />
      <ProgressBar />
    </div>
  );
}
