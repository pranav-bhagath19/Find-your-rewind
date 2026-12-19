import { createContext, useContext, useEffect, useState } from 'react';

const VISITED_KEY = 'all-rewinds-visited';

export const VisitedContext = createContext<{
  visited: Set<string>;
  toggleVisited: (id: string) => void;
  isVisited: (id: string) => boolean;
  visitedCount: number;
  totalCount: number;
} | undefined>(undefined);

export function VisitedProvider({ children, totalCount }: { children: React.ReactNode; totalCount: number }) {
  const [visited, setVisited] = useState<Set<string>>(new Set());

  useEffect(() => {
    const raw = localStorage.getItem(VISITED_KEY);
    if (raw) {
      try {
        setVisited(new Set(JSON.parse(raw)));
      } catch {
        // ignore corrupt storage
      }
    }
  }, []);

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

  const isVisited = (id: string) => visited.has(id);

  return (
    <VisitedContext.Provider value={{ visited, toggleVisited, isVisited, visitedCount: visited.size, totalCount }}>
      {children}
    </VisitedContext.Provider>
  );
}

export function useVisited() {
  const ctx = useContext(VisitedContext);
  if (!ctx) throw new Error('useVisited must be used within VisitedProvider');
  return ctx;
}
