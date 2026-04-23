import { parsePhoneNumberFromString } from 'libphonenumber-js';

/**
 * Match backend registration step-2: combine dial code with national part without double-prefixing
 * when the user pastes a full international number (e.g. +44…) while a country is selected.
 */
export function mergeDialAndNational(dialCode, nationalNumber) {
  const cc = (dialCode || '').trim();
  let raw = (nationalNumber || '').trim();
  if (!raw) return '';
  raw = raw.replace(/[\s\-\.\(\)]/g, '');
  if (!cc) {
    if (raw.startsWith('+')) return raw;
    if (raw.startsWith('00')) return '+' + raw.slice(2);
    return '';
  }
  if (raw.startsWith('+')) {
    return raw;
  }
  if (raw.startsWith('00')) {
    return '+' + raw.slice(2);
  }
  let national = raw;
  if (national.startsWith('0') && national.length > 1) {
    national = national.slice(1);
  }
  const dialDigits = cc.replace(/^\+/, '');
  if (national.startsWith(dialDigits)) {
    return `+${national}`;
  }
  return `${cc}${national}`;
}

/**
 * @returns {{ ok: true } | { ok: false, message: string }}
 */
export function validateSignupPhone(dialCode, nationalNumber) {
  const assembled = mergeDialAndNational(dialCode, nationalNumber);
  const digits = assembled.replace(/\D/g, '');
  if (!digits.length) {
    return {
      ok: false,
      message: 'Enter a phone number or tap Skip to continue without one.',
    };
  }

  const parsed = parsePhoneNumberFromString(assembled);
  if (!parsed) {
    return {
      ok: false,
      message:
        'Could not read this phone number. Use digits only (spaces and dashes are fine) and check the country code above.',
    };
  }

  if (!parsed.isPossible()) {
    return {
      ok: false,
      message:
        'This number looks incomplete or the wrong length for the selected country. Check the country code and enter the full mobile number.',
    };
  }

  if (!parsed.isValid()) {
    return {
      ok: false,
      message:
        'This phone number is not valid for that country. Check the number and country code, then try again.',
    };
  }

  return { ok: true };
}
