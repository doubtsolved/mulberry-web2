import { useCallback, useEffect, useState } from 'react';
import { triggerHaptic } from '../lib/haptics';

export type ThemeMode = 'sepia' | 'oled';

const STORAGE_KEY = 'mulberry-theme';

function readInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'sepia';
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'oled' || stored === 'sepia') return stored;
  } catch {
    // Ignore storage access restrictions
  }
  return document.documentElement.getAttribute('data-theme') === 'oled' ? 'oled' : 'sepia';
}

function applyThemeToDocument(theme: ThemeMode): void {
  const root = document.documentElement;
  root.setAttribute('data-theme', theme);
  root.classList.toggle('dark', theme === 'oled');
}

export function useTheme() {
  const [theme, setThemeState] = useState<ThemeMode>(readInitialTheme);

  useEffect(() => {
    applyThemeToDocument(theme);
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage access restrictions
    }
  }, [theme]);

  // Keep multiple tabs synchronized if the theme changes elsewhere
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && (event.newValue === 'sepia' || event.newValue === 'oled')) {
        setThemeState(event.newValue);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState((prev) => {
      if (prev === next) return prev;
      triggerHaptic('light');
      return next;
    });
  }, []);

  const toggleTheme = useCallback(() => {
    triggerHaptic('light');
    setThemeState((prev) => (prev === 'sepia' ? 'oled' : 'sepia'));
  }, []);

  return { theme, setTheme, toggleTheme };
}
