import { useEffect, useState } from 'react';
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

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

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
      <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur-sm">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <Link to="/" className="inline-flex items-center gap-2.5 text-fg font-semibold tracking-tight shrink-0">
            <span className="flex items-center justify-center w-7 h-7 rounded-[6px] border border-border bg-bg text-accent-hover">
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="text-[15px]">All Rewinds</span>
          </Link>

          <div className="hidden md:flex items-center">
            <NavigationMenu viewport={false}>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent text-secondary hover:bg-surface-raised hover:text-fg focus:bg-surface-raised focus:text-fg data-[state=open]:bg-surface-raised data-[state=open]:text-fg">
                    Browse
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="border-border bg-surface text-fg shadow-xl">
                    <ul className="grid w-[420px] gap-1.5 p-2 md:grid-cols-2">
                      <li className="md:col-span-2">
                        <NavigationMenuLink asChild className="hover:bg-surface-raised focus:bg-surface-raised">
                          <Link to="/" className="flex flex-col gap-1 rounded-md border border-border bg-bg p-3">
                            <div className="text-sm font-medium text-fg">All Rewinds 2026</div>
                            <p className="text-xs text-secondary leading-snug">
                              Browse the full directory, search, and track your visited pages.
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                      {CATEGORY_LIST.map(([cat, label]) => (
                        <li key={cat}>
                          <NavigationMenuLink asChild className="hover:bg-surface-raised focus:bg-surface-raised">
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
                    className={`${navigationMenuTriggerStyle()} bg-transparent text-secondary hover:bg-surface-raised hover:text-fg focus:bg-surface-raised focus:text-fg data-[active=true]:bg-surface-raised data-[active=true]:text-fg`}
                  >
                    <Link to="/submit">Submit</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink
                    asChild
                    active={pathname === '/about'}
                    className={`${navigationMenuTriggerStyle()} bg-transparent text-secondary hover:bg-surface-raised hover:text-fg focus:bg-surface-raised focus:text-fg data-[active=true]:bg-surface-raised data-[active=true]:text-fg`}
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
              className="hidden md:inline-flex items-center gap-1.5 rounded-button border border-border bg-bg px-3 py-1.5 text-xs font-medium text-fg hover:border-border-hover hover:bg-surface-raised transition-colors duration-150"
            >
              <Star className="w-3.5 h-3.5 text-warning" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-button border border-border bg-bg text-fg hover:border-border-hover"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-bg flex flex-col p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between pb-4 border-b border-border">
            <Link to="/" onClick={() => setMobileOpen(false)} className="font-semibold text-fg">
              All Rewinds
            </Link>
            <button
              type="button"
              autoFocus
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center w-9 h-9 rounded-button border border-border bg-surface text-fg"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <nav className="mt-6 flex-1 overflow-y-auto space-y-6" aria-label="Mobile links">
            <div className="space-y-1">
              <div className="px-2 pb-1 text-[11px] uppercase tracking-wider text-muted" style={{ fontFamily: 'var(--font-mono)' }}>
                Browse
              </div>
              <Link to="/" onClick={() => setMobileOpen(false)} className="block rounded-button px-3 py-2 text-base text-fg hover:bg-surface">
                All Rewinds
              </Link>
              {CATEGORY_LIST.map(([cat, label]) => (
                <Link
                  key={cat}
                  to={`/c/${cat}`}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-button px-3 py-2 text-base text-secondary hover:text-fg hover:bg-surface"
                >
                  {label}
                </Link>
              ))}
            </div>

            <div className="space-y-1 pt-4 border-t border-border">
              <div className="px-2 pb-1 text-[11px] uppercase tracking-wider text-muted" style={{ fontFamily: 'var(--font-mono)' }}>
                Project
              </div>
              <Link to="/submit" onClick={() => setMobileOpen(false)} className="block rounded-button px-3 py-2 text-base text-fg hover:bg-surface">
                Submit a Rewind
              </Link>
              <Link to="/about" onClick={() => setMobileOpen(false)} className="block rounded-button px-3 py-2 text-base text-fg hover:bg-surface">
                About
              </Link>
              <a
                href={config.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-button px-3 py-2 text-base text-fg hover:bg-surface"
              >
                <Star className="w-4 h-4 text-warning" aria-hidden="true" />
                GitHub (opens in new tab)
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
