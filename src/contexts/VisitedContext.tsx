import { createContext, useContext, useEffect, useState } from 'react';

const VISITED_KEY = 'all-rewinds-visited';

export const VisitedContext = createContext<{
  visited: Set<string>;
  toggleVisited: (id: string) => void;
  markVisited: (id: string) => void;
  clearVisited: () => void;
  isVisited: (id: string) => boolean;
  visitedCount: number;
  totalCount: number;
} | undefined>(undefined);

export function VisitedProvider({ children, totalCount }: { children: React.ReactNode; totalCount: number }) {
  const [visited, setVisited] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(VISITED_KEY);
      if (raw) return new Set(JSON.parse(raw));
    } catch {
      // ignore corrupt storage
    }
    return new Set();
  });

  useEffect(() => {
    localStorage.setItem(VISITED_KEY, JSON.stringify([...visited]));
  }, [visited]);

  const toggleVisited = (id: string) => {
    setVisited((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const markVisited = (id: string) => {
    setVisited((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  const clearVisited = () => {
    setVisited(new Set());
  };

  const isVisited = (id: string) => visited.has(id);

  return (
    <VisitedContext.Provider value={{ visited, toggleVisited, markVisited, clearVisited, isVisited, visitedCount: visited.size, totalCount }}>
      {children}
    </VisitedContext.Provider>
  );
}

export function useVisited() {
  const ctx = useContext(VisitedContext);
  if (!ctx) throw new Error('useVisited must be used within VisitedProvider');
  return ctx;
}
