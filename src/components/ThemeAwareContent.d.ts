export interface Props {
  lightComponent?: any;
  darkComponent?: any;
  class?: string;
}

declare const ThemeAwareContent: (_props: Props) => any;
export default ThemeAwareContent;

// Global window extensions for theme handling
declare global {
  interface Window {
    _themeContentObserver?: MutationObserver;
  }

  interface WindowEventMap {
    'theme-changed': CustomEvent<{ theme: 'light' | 'dark' }>;
  }
}
