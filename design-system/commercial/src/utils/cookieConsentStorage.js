/** @typedef {{ v: number, status: 'accepted' | 'rejected', ts: number }} CookieConsentRecord */

export const COOKIE_CONSENT_STORAGE_KEY = 'delora_commercial_cookie_consent_v1';

export const COOKIE_CONSENT_EVENT = 'delora-cookie-consent';

/**
 * @returns {CookieConsentRecord | null}
 */
export function readCookieConsent() {
  if (typeof localStorage === 'undefined') return null;
  try {
    const raw = localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed === 'object' &&
      parsed.v === 1 &&
      (parsed.status === 'accepted' || parsed.status === 'rejected') &&
      typeof parsed.ts === 'number'
    ) {
      return parsed;
    }
  } catch {
    /* ignore */
  }
  return null;
}

/**
 * @param {'accepted' | 'rejected'} status
 * @returns {CookieConsentRecord}
 */
export function writeCookieConsent(status) {
  const record = { v: 1, status, ts: Date.now() };
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(record));
    } catch {
      /* ignore quota / private mode */
    }
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_EVENT, { detail: record }));
  }
  return record;
}
