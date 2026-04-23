/**
 * Client-only flag images (avoids regional-indicator "two letters" on some Windows fonts).
 * Not sent to the API — use only for UI.
 */

const FLAGCDN_W40 = 'https://flagcdn.com/w40';

/**
 * @param {string | undefined} iso2 ISO 3166-1 alpha-2
 * @returns {string} URL or empty if invalid
 */
export function flagImgUrl(iso2) {
  if (!iso2 || typeof iso2 !== 'string') return '';
  const code = iso2.trim().toLowerCase();
  if (!/^[a-z]{2}$/.test(code)) return '';
  return `${FLAGCDN_W40}/${code}.png`;
}
