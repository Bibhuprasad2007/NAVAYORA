export type ThemeMode = 'dark' | 'light';

export const THEME_STORAGE_KEY = 'navayora-theme';
export const DEFAULT_THEME: ThemeMode = 'dark';

export function parseStoredTheme(raw: string | null | undefined): ThemeMode | null {
  if (raw === 'dark' || raw === 'light') {
    return raw;
  }
  return null;
}

export function resolveInitialTheme(options: {
  storedTheme: string | null | undefined;
  systemPrefersLight?: boolean;
  systemPrefersDark?: boolean;
}): ThemeMode {
  const parsed = parseStoredTheme(options.storedTheme);
  if (parsed) {
    return parsed;
  }

  if (options.systemPrefersDark) {
    return 'dark';
  }
  if (options.systemPrefersLight) {
    return 'light';
  }

  return DEFAULT_THEME;
}

export function readInitialBrowserTheme(): ThemeMode {
  if (typeof window === 'undefined') {
    return DEFAULT_THEME;
  }

  let stored: string | null = null;
  try {
    stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    stored = null;
  }

  const prefersDark =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  const prefersLight =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: light)').matches;

  return resolveInitialTheme({
    storedTheme: stored,
    systemPrefersDark: prefersDark,
    systemPrefersLight: prefersLight,
  });
}

export function applyThemeToDocument(theme: ThemeMode): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.toggle('dark', theme === 'dark');
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
}

export function persistThemePreference(theme: ThemeMode): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage failures in restricted contexts
  }
}
