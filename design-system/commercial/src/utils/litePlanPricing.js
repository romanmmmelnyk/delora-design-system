/**
 * EU + EEA + CH: show Lite at €15/mo in marketing copy.
 * UK (GB) and the rest of the world: £12/mo.
 */
export const EURO_LITE_COUNTRIES = new Set([
  'AT',
  'BE',
  'BG',
  'HR',
  'CY',
  'CZ',
  'DK',
  'EE',
  'FI',
  'FR',
  'DE',
  'GR',
  'HU',
  'IE',
  'IT',
  'LV',
  'LT',
  'LU',
  'MT',
  'NL',
  'PL',
  'PT',
  'RO',
  'SK',
  'SI',
  'ES',
  'SE',
  'IS',
  'LI',
  'NO',
  'CH',
]);

const IPAPI_URL = 'https://ipapi.co/json/';

/**
 * @returns {Promise<string|null>} ISO 3166-1 alpha-2 country code or null
 */
export async function fetchCountryCode() {
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(), 6000);
  try {
    const res = await fetch(IPAPI_URL, { signal: ac.signal, credentials: 'omit' });
    if (!res.ok) return null;
    const data = await res.json();
    const code = typeof data.country_code === 'string' ? data.country_code.toUpperCase() : null;
    return code && /^[A-Z]{2}$/.test(code) ? code : null;
  } catch {
    return null;
  } finally {
    clearTimeout(t);
  }
}

export function isEuroLiteRegion(countryCode) {
  return Boolean(countryCode && EURO_LITE_COUNTRIES.has(countryCode));
}
