import { createContext, useContext, useEffect, useState } from 'react';

const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

const ArcadeContext = createContext<{
  soundOn: boolean;
  toggleSound: () => void;
  crtOn: boolean;
  toggleCrt: () => void;
  konamiActive: boolean;
} | undefined>(undefined);

export function ArcadeProvider({ children }: { children: React.ReactNode }) {
  const [soundOn, setSoundOn] = useState(false);
  const [crtOn, setCrtOn] = useState(true);
  const [konamiActive, setKonamiActive] = useState(false);

  useEffect(() => {
    let idx = 0;
    let timer: number | undefined;
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === KONAMI[idx]) {
        idx++;
        if (idx === KONAMI.length) {
          idx = 0;
          setKonamiActive(true);
          window.clearTimeout(timer);
          timer = window.setTimeout(() => setKonamiActive(false), 10000);
        }
      } else {
        idx = key === KONAMI[0] ? 1 : 0;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <ArcadeContext.Provider
      value={{
        soundOn,
        toggleSound: () => setSoundOn((v) => !v),
        crtOn,
        toggleCrt: () => setCrtOn((v) => !v),
        konamiActive,
      }}
    >
      {children}
    </ArcadeContext.Provider>
  );
}

export function useArcade() {
  const ctx = useContext(ArcadeContext);
  if (!ctx) throw new Error('useArcade must be used within ArcadeProvider');
  return ctx;
}
