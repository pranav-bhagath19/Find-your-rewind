import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import rewinds from '../../data/rewinds.json';
import type { Rewind } from '../../types';
import { SearchBox } from '../SearchBox';
import { Logo } from '../Logo';

const allRewinds = rewinds as Rewind[];

interface Props {
  query: string;
  onQueryChange: (q: string) => void;
}

function getShortName(name: string): string {
  const parts = name.split(' — ');
  return parts.length > 1 ? parts[1] : name;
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

  // Orbit rings configuration (desktop: 8 planets across 3 rings, mobile: 5 planets)
  const planets = isMobile ? featured.slice(0, 5) : featured.slice(0, 8);
  const ringConfigs = isMobile
    ? [
        { radius: 92, duration: '34s', offset: 35, items: planets.slice(0, 2) },
        { radius: 138, duration: '50s', offset: 145, items: planets.slice(2, 5) },
      ]
    : [
        { radius: 130, duration: '36s', offset: 25, items: planets.slice(0, 2) },
        { radius: 205, duration: '52s', offset: 140, items: planets.slice(2, 5) },
        { radius: 280, duration: '70s', offset: 255, items: planets.slice(5, 8) },
      ];

  const planetSize = isMobile ? 54 : 72;
  const marqueeItems = [...featured, ...featured];

  return (
    <>
      <section
        className="relative min-h-[100svh] pt-[120px] pb-10 flex flex-col justify-between items-center text-center overflow-hidden"
        aria-label="Featured Rewinds"
      >
        {/* Huge horizon planet at the bottom of the hero (pure CSS) */}
        <div
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-full"
          style={{
            width: '160vw',
            height: '160vw',
            top: 'calc(100% - 110px)',
            background:
              'radial-gradient(circle at 50% 0%, rgba(62, 230, 255, 0.25) 0%, rgba(124, 92, 255, 0.16) 2%, #070815 6%, #02030A 25%)',
            boxShadow:
              '0 -4px 60px rgba(62, 230, 255, 0.22), 0 -12px 120px rgba(124, 92, 255, 0.2)',
          }}
          aria-hidden="true"
        >
          {/* Soft city-light dot pattern on the horizon */}
          <div
            className="absolute inset-x-0 top-0 h-40 opacity-25 rounded-t-full"
            style={{
              backgroundImage: 'radial-gradient(rgba(62, 230, 255, 0.55) 1px, transparent 1px)',
              backgroundSize: '26px 26px',
              maskImage: 'radial-gradient(ellipse 40% 80% at 50% 0%, black, transparent)',
              WebkitMaskImage: 'radial-gradient(ellipse 40% 80% at 50% 0%, black, transparent)',
            }}
          />
        </div>

        {/* Top: pill + headline + subtext */}
        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col items-center">
          <div
            className="inline-flex items-center gap-2 rounded-full glass-pill px-3.5 py-1 text-xs text-secondary mb-5"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan" aria-hidden="true" />
            <span>Rewind 2026 · {allRewinds.length} pages</span>
          </div>

          <h1
            className="max-w-3xl text-3xl sm:text-5xl md:text-[56px] font-bold leading-[1.08] bg-gradient-to-b from-[#F2F4FF] via-[#D8DDF8] to-[#989EC8] bg-clip-text text-transparent rgb-glitch-load"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Every Rewind 2026, in one place.
          </h1>

          <p className="mt-4 max-w-xl text-sm sm:text-base text-secondary leading-relaxed">
            Find your year in review from the tools you use. Tick them off as you go.
          </p>
        </div>

        {/* Center: Orbit System */}
        <div
          className="orbit-system relative z-10 my-6 flex items-center justify-center w-full"
          style={{ height: isMobile ? 310 : 420, perspective: '900px' }}
          aria-label="Featured Rewinds orbit"
        >
          <div
            className="relative flex items-center justify-center"
            style={{
              width: isMobile ? 300 : 600,
              height: isMobile ? 300 : 600,
              transform: 'rotateX(58deg)',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Glowing star core */}
            <div
              className="absolute w-10 h-10 sm:w-14 sm:h-14 rounded-full"
              style={{
                transform: 'rotateX(-58deg)',
                background: 'radial-gradient(circle, #FFFFFF 0%, #3EE6FF 38%, #7C5CFF 75%, transparent 100%)',
                boxShadow: '0 0 40px rgba(62, 230, 255, 0.55), 0 0 80px rgba(124, 92, 255, 0.4)',
              }}
              aria-hidden="true"
            />

            {/* Orbit rings & planets */}
            {ringConfigs.map((ring, rIdx) => (
              <div
                key={rIdx}
                className="absolute rounded-full pointer-events-none"
                style={{
                  width: ring.radius * 2,
                  height: ring.radius * 2,
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  transformStyle: 'preserve-3d',
                }}
              >
                <div
                  className="orbit-track absolute inset-0"
                  style={{ '--orbit-duration': ring.duration, transformStyle: 'preserve-3d' } as React.CSSProperties}
                >
                  {ring.items.map((item, idx) => {
                    const angle = ring.offset + (360 / ring.items.length) * idx;
                    return (
                      <div
                        key={item.id}
                        className="absolute top-1/2 left-1/2"
                        style={{
                          transform: `rotate(${angle}deg) translateX(${ring.radius}px) rotate(-${angle}deg)`,
                          transformStyle: 'preserve-3d',
                        }}
                      >
                        <div
                          className="orbit-planet-upright -translate-x-1/2 -translate-y-1/2"
                          style={{ '--orbit-duration': ring.duration } as React.CSSProperties}
                        >
                          <button
                            type="button"
                            onClick={() => scrollToCard(item.id)}
                            aria-label={`Jump to ${item.name}`}
                            style={{ transform: 'rotateX(-58deg)' }}
                            className="pointer-events-auto group flex flex-col items-center gap-1.5 focus-visible:outline-none"
                          >
                            <Logo
                              url={item.url}
                              name={item.name}
                              logo={item.logo}
                              category={item.category}
                              size={planetSize}
                              padding={10}
                              className="transition-transform duration-200 group-hover:scale-110"
                            />
                            <span
                              className="px-2 py-0.5 rounded-full glass-pill text-[10px] text-fg/90 whitespace-nowrap max-w-[115px] truncate opacity-90 group-hover:opacity-100"
                              style={{ fontFamily: 'var(--font-mono)' }}
                            >
                              {getShortName(item.name)}
                            </span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom: floating glass search pill + round Browse button */}
        <div className="relative z-10 w-full max-w-xl mx-auto px-4 flex flex-col items-center gap-3">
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
            className="inline-flex items-center gap-2 rounded-full glass-pill px-5 py-2 text-xs font-medium text-fg hover:bg-white/10 transition-colors duration-150"
          >
            <span>Browse all Rewinds</span>
            <ArrowDown className="w-3.5 h-3.5 text-cyan" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Free-floating borderless Popular now marquee */}
      <div className="py-5">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex items-center gap-4">
          <span
            className="text-[11px] uppercase tracking-wider text-muted shrink-0"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            Popular now
          </span>

          <div
            className="flex-1 overflow-hidden no-scrollbar"
            style={{
              maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
            }}
          >
            <div className="flex w-max gap-3 animate-popular-marquee py-1">
              {marqueeItems.map((item, idx) => (
                <button
                  key={`${item.id}-${idx}`}
                  type="button"
                  onClick={() => scrollToCard(item.id)}
                  className="inline-flex items-center gap-2 rounded-full glass-pill px-3 py-1.5 text-xs text-secondary hover:text-fg transition-colors shrink-0"
                >
                  <Logo
                    url={item.url}
                    name={item.name}
                    logo={item.logo}
                    category={item.category}
                    size={24}
                    padding={3}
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
