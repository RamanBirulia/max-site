/**
 * Utility functions for theme-aware content management
 */

export type Theme = 'light' | 'dark' | 'system';

/**
 * Get the current theme preference from localStorage or system
 */
export function getThemePreference(): Theme {
  if (typeof localStorage !== 'undefined' && localStorage.getItem('theme')) {
    return localStorage.getItem('theme') as Theme;
  }
  return 'system';
}

/**
 * Get the resolved theme (converts 'system' to actual light/dark)
 */
export function getResolvedTheme(): 'light' | 'dark' {
  const preference = getThemePreference();

  if (preference === 'system') {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  }

  return preference === 'dark' ? 'dark' : 'light';
}

/**
 * Check if dark mode is currently active
 */
export function isDarkMode(): boolean {
  if (typeof document !== 'undefined') {
    return document.documentElement.classList.contains('dark');
  }
  return getResolvedTheme() === 'dark';
}

/**
 * Set theme and update DOM
 */
export function setTheme(theme: Theme): void {
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('theme', theme);
  }

  const resolvedTheme = theme === 'system' ?
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') :
    theme;

  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('dark', resolvedTheme === 'dark');
  }

  // Dispatch custom event
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('theme-changed', {
      detail: { theme: resolvedTheme }
    }));
  }
}

/**
 * Toggle between light and dark theme
 */
export function toggleTheme(): void {
  const current = getResolvedTheme();
  setTheme(current === 'dark' ? 'light' : 'dark');
}

/**
 * Initialize theme on page load
 */
export function initializeTheme(): void {
  const theme = getThemePreference();
  const resolvedTheme = theme === 'system' ?
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') :
    theme;

  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('dark', resolvedTheme === 'dark');
  }
}

/**
 * Listen for system theme changes
 */
export function watchSystemTheme(): () => void {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return () => {};
  }

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

  const handleChange = () => {
    if (getThemePreference() === 'system') {
      const newTheme = mediaQuery.matches ? 'dark' : 'light';
      document.documentElement.classList.toggle('dark', newTheme === 'dark');

      window.dispatchEvent(new CustomEvent('theme-changed', {
        detail: { theme: newTheme }
      }));
    }
  };

  mediaQuery.addEventListener('change', handleChange);

  // Return cleanup function
  return () => {
    mediaQuery.removeEventListener('change', handleChange);
  };
}

/**
 * Create a theme-aware class name generator
 */
export function createThemeClasses(lightClasses: string, darkClasses: string): string {
  return `${lightClasses} dark:${darkClasses}`;
}

/**
 * Conditional theme-based content selection
 */
export function themeConditional<T>(lightContent: T, darkContent: T): T {
  return isDarkMode() ? darkContent : lightContent;
}

/**
 * Get theme-appropriate colors
 */
export const themeColors = {
  text: {
    primary: 'text-zinc-800 dark:text-zinc-100',
    secondary: 'text-zinc-600 dark:text-zinc-400',
    tertiary: 'text-zinc-500 dark:text-zinc-500',
  },
  bg: {
    primary: 'bg-white dark:bg-zinc-900',
    secondary: 'bg-zinc-50 dark:bg-zinc-800',
    tertiary: 'bg-zinc-100 dark:bg-zinc-700',
  },
  border: {
    primary: 'border-zinc-200 dark:border-zinc-700',
    secondary: 'border-zinc-100 dark:border-zinc-800',
  },
  ring: {
    primary: 'ring-zinc-900/5 dark:ring-white/10',
    secondary: 'ring-zinc-900/10 dark:ring-white/5',
  },
  accent: {
    primary: 'text-teal-600 dark:text-purple-400',
    hover: 'hover:text-teal-500 dark:hover:text-purple-400',
  }
};

/**
 * Theme-aware animation classes
 */
export const themeAnimations = {
  transition: 'transition-colors duration-200',
  fadeIn: 'animate-in fade-in duration-200',
  fadeOut: 'animate-out fade-out duration-200',
};

/**
 * Debug utility to log current theme state
 */
export function debugTheme(): void {
  if (typeof console !== 'undefined') {
    console.group('Theme Debug Info');
    console.log('Preference:', getThemePreference());
    console.log('Resolved:', getResolvedTheme());
    console.log('Dark mode active:', isDarkMode());
    console.log('HTML class list:', document.documentElement.classList.toString());
    console.groupEnd();
  }
}
