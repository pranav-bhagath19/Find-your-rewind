import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, RotateCcw, Star, X } from 'lucide-react';
import { config } from '../../config';
import { CATEGORIES, type Category } from '../../types';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';

const CATEGORY_LIST = Object.entries(CATEGORIES) as [Category, string][];

const CATEGORY_DESCRIPTIONS: Record<Category, string> = {
  'dev-tools': 'GitHub, Chrome, Cloudflare, and developer tooling recaps.',
  coding: 'IDE stats, LeetCode, competitive programming, and coding metrics.',
  platforms: 'Spotify, Steam, YouTube, console, and consumer platforms.',
  community: 'DEV.to and community-built year-in-review pages.',
  other: 'Miscellaneous 2026 recaps and annual trackers.',
};

export function Nav() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 96 && y > lastY.current + 6) {
        setHidden(true);
      } else if (y < lastY.current - 6 || y <= 48) {
        setHidden(false);
      }
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <div
        className={`fixed top-4 inset-x-0 z-40 px-4 flex justify-center pointer-events-none transition-transform duration-300 ${
          hidden && !mobileOpen ? '-translate-y-24' : 'translate-y-0'
        }`}
      >
        <header className="pointer-events-auto w-full max-w-[880px] rounded-full glass-pill px-4 sm:px-5 h-14 flex items-center justify-between gap-4">
          <Link to="/" className="inline-flex items-center gap-2.5 text-fg font-semibold tracking-tight shrink-0">
            <span
              className="flex items-center justify-center w-8 h-8 rounded-full text-accent-text"
              style={{
                background: 'linear-gradient(135deg, var(--color-accent), var(--color-cyan))',
                boxShadow: '0 0 16px rgba(124, 92, 255, 0.5)',
              }}
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="text-[15px]">All Rewinds</span>
          </Link>

          <div className="hidden md:flex items-center">
            <NavigationMenu viewport={false}>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="rounded-full bg-transparent text-secondary hover:bg-white/5 hover:text-fg focus:bg-white/5 focus:text-fg data-[state=open]:bg-white/10 data-[state=open]:text-fg">
                    Browse
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="rounded-[24px] border-0 bg-transparent p-0 shadow-none">
                    <ul className="glass-card grid w-[430px] gap-1.5 p-3 md:grid-cols-2">
                      <li className="md:col-span-2">
                        <NavigationMenuLink asChild className="rounded-[18px] hover:bg-white/5 focus:bg-white/5">
                          <Link to="/" className="flex flex-col gap-1 p-3">
                            <div className="text-sm font-medium text-fg">All Rewinds 2026</div>
                            <p className="text-xs text-secondary leading-snug">
                              Browse the full directory, search, and track your explored systems.
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                      {CATEGORY_LIST.map(([cat, label]) => (
                        <li key={cat}>
                          <NavigationMenuLink asChild className="rounded-[16px] hover:bg-white/5 focus:bg-white/5">
                            <Link to={`/c/${cat}`}>
                              <div className="text-sm leading-none font-medium text-fg">{label}</div>
                              <p className="text-secondary line-clamp-2 text-xs leading-snug">
                                {CATEGORY_DESCRIPTIONS[cat]}
                              </p>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink
                    asChild
                    active={pathname === '/submit'}
                    className={`${navigationMenuTriggerStyle()} rounded-full bg-transparent text-secondary hover:bg-white/5 hover:text-fg focus:bg-white/5 focus:text-fg data-[active=true]:bg-white/10 data-[active=true]:text-fg`}
                  >
                    <Link to="/submit">Submit</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink
                    asChild
                    active={pathname === '/about'}
                    className={`${navigationMenuTriggerStyle()} rounded-full bg-transparent text-secondary hover:bg-white/5 hover:text-fg focus:bg-white/5 focus:text-fg data-[active=true]:bg-white/10 data-[active=true]:text-fg`}
                  >
                    <Link to="/about">About</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={config.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Star on GitHub (opens in new tab)"
              className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-white/5 hover:bg-white/10 px-3.5 py-1.5 text-xs font-medium text-fg transition-colors duration-150"
            >
              <Star className="w-3.5 h-3.5 text-cyan" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/5 text-fg hover:bg-white/10"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </header>
      </div>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-bg/80 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="glass-card w-full max-w-md rounded-[32px] p-6 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between pb-4">
              <Link to="/" onClick={() => setMobileOpen(false)} className="font-semibold text-fg">
                All Rewinds
              </Link>
              <button
                type="button"
                autoFocus
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/5 text-fg hover:bg-white/10"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <nav className="mt-2 flex-1 overflow-y-auto space-y-6" aria-label="Mobile links">
              <div className="space-y-1">
                <div className="px-3 pb-1 text-[11px] uppercase tracking-wider text-muted" style={{ fontFamily: 'var(--font-mono)' }}>
                  Browse
                </div>
                <Link to="/" onClick={() => setMobileOpen(false)} className="block rounded-full px-4 py-2 text-base text-fg hover:bg-white/5">
                  All Rewinds
                </Link>
                {CATEGORY_LIST.map(([cat, label]) => (
                  <Link
                    key={cat}
                    to={`/c/${cat}`}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-full px-4 py-2 text-base text-secondary hover:text-fg hover:bg-white/5"
                  >
                    {label}
                  </Link>
                ))}
              </div>

              <div className="space-y-1 pt-2">
                <div className="px-3 pb-1 text-[11px] uppercase tracking-wider text-muted" style={{ fontFamily: 'var(--font-mono)' }}>
                  Project
                </div>
                <Link to="/submit" onClick={() => setMobileOpen(false)} className="block rounded-full px-4 py-2 text-base text-fg hover:bg-white/5">
                  Submit a Rewind
                </Link>
                <Link to="/about" onClick={() => setMobileOpen(false)} className="block rounded-full px-4 py-2 text-base text-fg hover:bg-white/5">
                  About
                </Link>
                <a
                  href={config.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-full px-4 py-2 text-base text-fg hover:bg-white/5"
                >
                  <Star className="w-4 h-4 text-cyan" aria-hidden="true" />
                  GitHub (opens in new tab)
                </a>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
