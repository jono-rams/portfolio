'use client';

import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';

type Theme = 'dark' | 'light';

const emptySubscribe = () => () => {};

function subscribeToTheme(callback: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== 'theme') return;
    const next: Theme = event.newValue === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    window.dispatchEvent(new CustomEvent('theme-change', { detail: next }));
    callback();
  };

  window.addEventListener('theme-change', callback);
  window.addEventListener('storage', onStorage);

  return () => {
    window.removeEventListener('theme-change', callback);
    window.removeEventListener('storage', onStorage);
  };
}

function getThemeSnapshot(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

function getServerThemeSnapshot(): Theme {
  return 'dark';
}

/**
 * Accessible theme toggle switching between dark and light themes,
 * persisting preference to localStorage and staying in sync across tabs.
 */
export default function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    window.dispatchEvent(new CustomEvent('theme-change', { detail: next }));
  };

  const isLight = mounted && theme === 'light';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
      title={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
      className="inline-flex h-10 w-10 items-center justify-center rounded-md text-text-secondary hover:text-text-main hover:bg-surface-subtle transition-[color,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
    >
      {isLight ? (
        <Moon className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Sun className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}