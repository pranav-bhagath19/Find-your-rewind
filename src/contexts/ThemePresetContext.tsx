import { createContext, useContext, useEffect, useState } from 'react';

export type AccentPreset = 'amber' | 'cyan' | 'lime' | 'bone';

export const ACCENT_PRESETS: { id: AccentPreset; label: string; hex: string }[] = [
  { id: 'amber', label: 'Amber', hex: '#FFC531' },
  { id: 'cyan', label: 'Cyan', hex: '#4DA8E0' },
  { id: 'lime', label: 'Lime', hex: '#8BE04E' },
  { id: 'bone', label: 'Bone', hex: '#EDE6D3' },
];

const ACCENT_KEY = 'all-rewinds-accent-preset';
const FX_KEY = 'all-rewinds-fx';

interface ThemePresetContextValue {
  accent: AccentPreset;
  setAccent: (preset: AccentPreset) => void;
  fxEnabled: boolean;
  toggleFx: () => void;
}

const ThemePresetContext = createContext<ThemePresetContextValue | undefined>(undefined);

export function ThemePresetProvider({ children }: { children: React.ReactNode }) {
  const [accent, setAccentState] = useState<AccentPreset>(() => {
    try {
      const saved = localStorage.getItem(ACCENT_KEY) as AccentPreset | null;
      if (saved && ACCENT_PRESETS.some((p) => p.id === saved)) return saved;
    } catch {
      // ignore storage errors
    }
    return 'amber';
  });

  const [fxEnabled, setFxEnabled] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    try {
      const saved = localStorage.getItem(FX_KEY);
      if (saved !== null) return saved === 'true';
    } catch {
      // ignore storage errors
    }
    return true;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accent);
    try {
      localStorage.setItem(ACCENT_KEY, accent);
    } catch {
      // ignore
    }
  }, [accent]);

  useEffect(() => {
    document.documentElement.setAttribute('data-fx', fxEnabled ? 'on' : 'off');
    try {
      localStorage.setItem(FX_KEY, String(fxEnabled));
    } catch {
      // ignore
    }
  }, [fxEnabled]);

  const setAccent = (preset: AccentPreset) => setAccentState(preset);
  const toggleFx = () => setFxEnabled((prev) => !prev);

  return (
    <ThemePresetContext.Provider value={{ accent, setAccent, fxEnabled, toggleFx }}>
      {children}
    </ThemePresetContext.Provider>
  );
}

export function useThemePreset() {
  const ctx = useContext(ThemePresetContext);
  if (!ctx) throw new Error('useThemePreset must be used within ThemePresetProvider');
  return ctx;
}
