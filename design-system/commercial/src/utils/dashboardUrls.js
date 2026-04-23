/**
 * Absolute URL to the Delora dashboard (product app). Empty string if VITE_DASHBOARD_URL is unset.
 * @param {string} [path] — path starting with /, e.g. '/billing'
 */
export function dashboardUrl(path = '') {
  const base = import.meta.env.VITE_DASHBOARD_URL;
  if (typeof base !== 'string' || !base.trim()) return '';
  const normalized = base.replace(/\/$/, '');
  const p = path && !path.startsWith('/') ? `/${path}` : path || '';
  return `${normalized}${p}`;
}
