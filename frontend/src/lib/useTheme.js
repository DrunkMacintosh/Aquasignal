import { useCallback, useEffect, useState } from 'react';

// Reads/sets the page theme. The initial class is applied pre-paint by the boot
// script in index.html; this hook keeps React in sync and persists the choice.
const STORAGE_KEY = 'aquasignal.theme';

function currentTheme() {
  if (typeof document === 'undefined') return 'dark';
  return document.documentElement.classList.contains('light') ? 'light' : 'dark';
}

export function useTheme() {
  const [theme, setTheme] = useState(currentTheme);

  // If another surface changes the theme, reflect it here.
  useEffect(() => {
    const sync = () => setTheme(currentTheme());
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  const toggle = useCallback(() => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage may be unavailable; the class change still applies for this session */
    }
    setTheme(next);
  }, []);

  return { theme, toggle };
}
