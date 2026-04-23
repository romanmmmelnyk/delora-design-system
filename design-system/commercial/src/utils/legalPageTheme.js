export const LEGAL_PAGE_THEME_STORAGE_KEY = 'commercial-legal-doc-theme';

/** Applied to `document.documentElement` when a legal reading page uses light theme (header/nav copy in App.vue). */
export const LEGAL_PAGE_LIGHT_DOM_CLASS = 'legal-doc-theme-light';

/** @returns {'dark' | 'light'} */
export function readLegalPageTheme() {
  if (typeof localStorage === 'undefined') return 'dark';
  const v = localStorage.getItem(LEGAL_PAGE_THEME_STORAGE_KEY);
  return v === 'light' ? 'light' : 'dark';
}

/** @param {'dark' | 'light'} theme */
export function writeLegalPageTheme(theme) {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(LEGAL_PAGE_THEME_STORAGE_KEY, theme === 'light' ? 'light' : 'dark');
}

/** Routes that use SupportArticleLayout / responsible disclosure reading theme (syncs with {@link LEGAL_PAGE_LIGHT_DOM_CLASS}). */
export function isLegalDocThemeRoute(route) {
  if (!route || typeof route.path !== 'string') return false;
  const p = route.path;
  if (p === '/legal' || p.startsWith('/legal/')) return true;
  if (p === '/security/responsible-disclosure') return true;
  return false;
}

/**
 * Toggle &lt;html&gt; class and notify App (burger icon). Call when the user switches light/dark on a legal page.
 * @param {boolean} isLight
 */
export function applyLegalReadingLightMode(isLight) {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.toggle(LEGAL_PAGE_LIGHT_DOM_CLASS, Boolean(isLight));
  window.dispatchEvent(new CustomEvent('legal-doc-theme-changed', { detail: { light: Boolean(isLight) } }));
}
