import { useCallback, useEffect, useState } from 'react';

export type ThemeMode = 'paper' | 'dark';

const THEME_KEY = 'tw_theme_mode';
const LEGACY_STAGE_KEY = 'tw_sing_stage_dark';
const THEME_EVENT = 'tw-theme-change';

function readStoredTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'paper';
  const stored = window.localStorage.getItem(THEME_KEY);
  if (stored === 'dark' || stored === 'paper') return stored;
  if (window.localStorage.getItem(LEGACY_STAGE_KEY) === 'true') return 'dark';
  return 'paper';
}

function applyThemeToDom(mode: ThemeMode) {
  if (typeof document === 'undefined') return;
  if (mode === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
}

export function useTheme() {
  const [theme, setThemeState] = useState<ThemeMode>(readStoredTheme);

  useEffect(() => {
    applyThemeToDom(theme);
  }, [theme]);

  useEffect(() => {
    const sync = () => {
      const next = readStoredTheme();
      setThemeState(next);
      applyThemeToDom(next);
    };
    window.addEventListener(THEME_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(THEME_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const setTheme = useCallback((next: ThemeMode) => {
    window.localStorage.setItem(THEME_KEY, next);
    applyThemeToDom(next);
    setThemeState(next);
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'paper' : 'dark');
  }, [theme, setTheme]);

  return {
    theme,
    isDark: theme === 'dark',
    setTheme,
    toggleTheme,
  };
}
