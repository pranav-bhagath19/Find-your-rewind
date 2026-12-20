import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import rewinds from '../../data/rewinds.json';
import type { Rewind } from '../../types';
import { TiltedGridHero, type TiltedGridImage } from '../ui/tilted-grid-hero';
import { SearchBox } from '../SearchBox';
import { Logo } from '../Logo';

const allRewinds = rewinds as Rewind[];

interface Props {
  query: string;
  onQueryChange: (q: string) => void;
}

export function Hero({ query, onQueryChange }: Props) {
  const searchRef = useRef<HTMLInputElement>(null);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 640
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((e.key === '/' && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const featured = useMemo(() => {
    const list = allRewinds.filter((r) => r.featured);
    return list.length > 0 ? list : allRewinds.slice(0, 8);
  }, []);

  const heroImages = useMemo<TiltedGridImage[]>(() => {
    const base = featured.map((r) => ({
      src: r.tile || `/tiles/${r.id}.png`,
      alt: r.name,
    }));
    if (base.length === 0) return [];
    const out = [...base];
    while (out.length < 6) {
      out.push(...base);
    }
    return out;
  }, [featured]);

  const scrollToGrid = () => {
    document.getElementById('rewinds')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleQueryChange = (val: string) => {
    onQueryChange(val);
    if (val.trim().length === 1) {
      scrollToGrid();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    scrollToGrid();
  };

  const scrollToCard = (id: string) => {
    const el = document.getElementById(`rewind-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.focus({ preventScroll: true });
    } else {
      scrollToGrid();
    }
  };

  const marqueeItems = [...featured, ...featured];

  return (
    <>
      <section className="relative overflow-hidden" aria-label="Featured Rewinds">
        {/* Large soft planet / horizon glow behind bottom of hero */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-80 z-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(124, 92, 255, 0.28), rgba(62, 230, 255, 0.14) 45%, transparent 75%)',
          }}
          aria-hidden="true"
        />

        <TiltedGridHero
          images={heroImages}
          speed={4}
          tileHeight={isMobile ? 22 : 30}
          aspectRatio={16 / 9}
          gap={8}
          axis={52}
          curve={75}
          fade={14}
          className="h-[640px] lg:h-[740px] w-full border-b border-border bg-transparent"
        >
          <div className="relative z-10 flex h-full flex-col justify-between text-center">
            {/* Top scrim + headline */}
            <div className="bg-gradient-to-b from-bg via-bg/85 to-transparent pt-8 sm:pt-12 pb-14 px-4 sm:px-6">
              <div className="max-w-[1200px] mx-auto flex flex-col items-center">
                <div
                  className="inline-flex items-center gap-2 rounded-badge border border-border bg-panel/90 px-3 py-1 text-xs text-secondary mb-4"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan" aria-hidden="true" />
                  <span>Rewind 2026 · {allRewinds.length} pages</span>
                </div>

                <h1
                  className="max-w-3xl text-3xl sm:text-5xl font-bold leading-[1.1] text-fg rgb-glitch-load rgb-glitch-hover"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Every Rewind 2026, in one place.
                </h1>

                <p className="mt-3 max-w-xl text-sm sm:text-base text-secondary leading-relaxed">
                  Find your year in review from the tools you use. Tick them off as you go.
                </p>
              </div>
            </div>

            {/* Bottom scrim + search + browse CTA */}
            <div className="bg-gradient-to-t from-bg via-bg/85 to-transparent pt-14 pb-8 sm:pb-10 px-4 sm:px-6">
              <div className="max-w-xl mx-auto flex flex-col items-center gap-3">
                <form onSubmit={handleSubmit} className="w-full" role="search">
                  <SearchBox
                    ref={searchRef}
                    id="hero-search"
                    value={query}
                    onChange={handleQueryChange}
                    placeholder="Search tools, wrapped, or year-in-review…"
                    showShortcut
                  />
                </form>

                <button
                  type="button"
                  onClick={scrollToGrid}
                  className="inline-flex items-center gap-1.5 rounded-button border border-border bg-panel/90 px-4 py-2 text-xs font-medium text-fg hover:border-border-hover hover:bg-surface-raised transition-colors duration-150"
                >
                  <span>Browse all Rewinds</span>
                  <ArrowDown className="w-3.5 h-3.5 text-cyan" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </TiltedGridHero>
      </section>

      {/* Popular now auto-scrolling marquee (no native scrollbar, edge fade masks) */}
      <div className="border-b border-border bg-panel/75 backdrop-blur-sm">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3 flex items-center gap-4">
          <span
            className="text-[11px] uppercase tracking-wider text-muted shrink-0"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            Popular now
          </span>

          <div
            className="flex-1 overflow-hidden no-scrollbar"
            style={{
              maskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
            }}
          >
            <div className="flex w-max gap-2.5 animate-popular-marquee">
              {marqueeItems.map((item, idx) => (
                <button
                  key={`${item.id}-${idx}`}
                  type="button"
                  onClick={() => scrollToCard(item.id)}
                  className="inline-flex items-center gap-2 rounded-badge border border-border bg-bg/90 px-2.5 py-1 text-xs text-secondary hover:text-fg hover:border-border-hover transition-colors shrink-0"
                >
                  <Logo
                    url={item.url}
                    name={item.name}
                    logo={item.logo}
                    category={item.category}
                    size={24}
                    className="!p-0.5 !rounded-[6px]"
                  />
                  <span className="whitespace-nowrap">{item.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
