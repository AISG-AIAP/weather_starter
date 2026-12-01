import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { logInteraction } from '../api';
import { THEMES, THEME_STORAGE_KEY, findTheme, type Theme } from './themes';

interface ThemeContextValue {
  theme: Theme;
  themes: Theme[];
  setTheme: (id: string) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function readStoredThemeId(): string | null {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    // Storage can be unavailable (private mode, blocked cookies); fall back to the default.
    return null;
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => findTheme(readStoredThemeId()));

  // Keep <html data-theme> in sync; the CSS variable blocks in index.css key off it.
  useEffect(() => {
    document.documentElement.dataset.theme = theme.id;
  }, [theme.id]);

  const setTheme = useCallback((id: string) => {
    const next = findTheme(id);
    setThemeState(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next.id);
    } catch {
      // Not persisted; the choice still applies for this visit.
    }
    logInteraction('theme_changed', { theme: next.id });
  }, []);

  const value = useMemo(() => ({ theme, themes: THEMES, setTheme }), [theme, setTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
