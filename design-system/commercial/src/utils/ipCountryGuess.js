/**
 * Lightweight IP-based country hint for the signup country picker (browser fetch, no API key).
 * Maps ipapi.co response onto names from SIGNUP_DIAL_COUNTRIES.
 */

const IPAPI_URL = 'https://ipapi.co/json/';

/** API / locale naming differences vs our static list */
const NAME_ALIASES = {
  czechia: 'Czech Republic',
  "côte d'ivoire": 'Ivory Coast',
  "cote d'ivoire": 'Ivory Coast',
  türkiye: 'Turkey',
  turkiye: 'Turkey',
  macedonia: 'North Macedonia',
};

/** ISO 3166-1 alpha-2 when country_name does not match our list */
const ISO_TO_LIST_NAME = {
  CZ: 'Czech Republic',
  CI: 'Ivory Coast',
  TR: 'Turkey',
};

/**
 * @param {string} countryName
 * @param {string} countryCode ISO2 from API
 * @param {{ name: string }[]} list
 * @returns {string|null} Canonical `name` from list or null
 */
export function resolveCountryNameToSignupList(countryName, countryCode, list) {
  const names = new Set(list.map((c) => c.name));

  const byExact = (n) => {
    if (!n || typeof n !== 'string') return null;
    const t = n.trim();
    if (!t) return null;
    if (names.has(t)) return t;
    const lower = t.toLowerCase();
    const found = list.find((c) => c.name.toLowerCase() === lower);
    if (found) return found.name;
    const alias = NAME_ALIASES[lower];
    if (alias && names.has(alias)) return alias;
    return null;
  };

  let resolved = byExact(countryName);
  if (resolved) return resolved;

  if (countryCode && typeof countryCode === 'string') {
    const code = countryCode.trim().toUpperCase();
    const fromIso = ISO_TO_LIST_NAME[code];
    if (fromIso && names.has(fromIso)) return fromIso;
  }

  return null;
}

/**
 * @param {{ timeoutMs?: number }} [options]
 * @returns {Promise<{ countryName: string, countryCode: string } | null>}
 */
export async function fetchCountryHintFromIp({ timeoutMs = 4000 } = {}) {
  const controller = new AbortController();
  const tid = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(IPAPI_URL, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (data && data.error) return null;
    const countryName =
      typeof data.country_name === 'string' ? data.country_name.trim() : '';
    const countryCode =
      typeof data.country_code === 'string' ? data.country_code.trim() : '';
    if (!countryName && !countryCode) return null;
    return { countryName, countryCode };
  } catch {
    return null;
  } finally {
    clearTimeout(tid);
  }
}
