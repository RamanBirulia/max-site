import { getCurrentLanguage, setStoredLanguage, type Language } from '@/i18n';

// Initialize language on client side
export function initializeLanguage() {
  if (typeof window === 'undefined') return;

  // Get language from URL or stored preference
  const currentLang = getCurrentLanguage(new URL(window.location.href));

  // Store the current language globally for React components
  (window as any).__CURRENT_LANG__ = currentLang;

  // Set data attribute on html element for CSS selectors if needed
  document.documentElement.setAttribute('data-lang', currentLang);

  // Store in localStorage for persistence
  setStoredLanguage(currentLang);
}

// Get current language from client side
export function getClientLanguage(): Language {
  if (typeof window === 'undefined') return 'en';

  return (window as any).__CURRENT_LANG__ || 'en';
}

// Initialize when DOM is ready
if (typeof window !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeLanguage);
  } else {
    initializeLanguage();
  }
}
