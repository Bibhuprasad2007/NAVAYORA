import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  applyThemeToDocument,
  parseStoredTheme,
  persistThemePreference,
  readInitialBrowserTheme,
  THEME_STORAGE_KEY,
  type ThemeMode,
} from '../utils/theme';

interface ThemeContextValue {
  theme: ThemeMode;
  setTheme: (next: ThemeMode) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(() => readInitialBrowserTheme());

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  // Keep synced with OS preference only when user has not explicitly saved a manual preference
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;

    const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const lightQuery = window.matchMedia('(prefers-color-scheme: light)');

    const handleSystemChange = () => {
      let hasSaved = false;
      try {
        hasSaved = parseStoredTheme(window.localStorage.getItem(THEME_STORAGE_KEY)) !== null;
      } catch {
        hasSaved = false;
      }
      if (!hasSaved) {
        setThemeState(readInitialBrowserTheme());
      }
    };

    darkQuery.addEventListener('change', handleSystemChange);
    lightQuery.addEventListener('change', handleSystemChange);
    return () => {
      darkQuery.removeEventListener('change', handleSystemChange);
      lightQuery.removeEventListener('change', handleSystemChange);
    };
  }, []);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState(next);
    persistThemePreference(next);
    applyThemeToDocument(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      persistThemePreference(next);
      applyThemeToDocument(next);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ theme, setTheme, toggleTheme }),
    [theme, setTheme, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
