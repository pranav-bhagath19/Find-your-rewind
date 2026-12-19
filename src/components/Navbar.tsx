import { Link } from 'react-router-dom';
import { Moon, Sun, Link as LinkIcon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="sticky top-0 z-20 border-b border-border/60 bg-bg/80 backdrop-blur-backdrop" aria-label="Main navigation">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight">
            All Rewinds
          </Link>
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              className="p-2 rounded-button hover:bg-accent/10 transition"
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
            <a
              href="https://github.com/prana/all-rewinds"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View on GitHub (opens in a new tab)"
              className="p-2 rounded-button hover:bg-accent/10 transition"
            >
              <LinkIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
