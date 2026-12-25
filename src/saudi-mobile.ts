import { toWesternDigits } from "./digits.js";

/**
 * Normalize and validate Saudi mobile numbers.
 *
 * Valid Saudi mobile numbers are 10 digits locally (05xxxxxxxx).
 * The third digit identifies the original operator range:
 * 050/053/055 STC, 054/056 Mobily, 058/059 Zain, 057 Virgin Mobile.
 * Mobile number portability means the prefix no longer guarantees
 * the current operator.
 */

const OPERATORS: Record<string, string> = {
  "050": "STC",
  "053": "STC",
  "055": "STC",
  "054": "Mobily",
  "056": "Mobily",
  "058": "Zain",
  "059": "Zain",
  "057": "Virgin Mobile",
};

/**
 * Normalize a number to local format (05xxxxxxxx, 10 digits),
 * or return null when it is not a valid Saudi mobile number.
 *
 * Accepts local (0501234567), international (+966 50 123 4567),
 * 00966-prefixed and bare country-code (966501234567) forms, with
 * spaces, dashes, dots, parentheses and Arabic-Indic digits.
 */
export function saudiMobileToLocal(
  number: string | null | undefined,
): string | null {
  if (number === null || number === undefined) {
    return null;
  }

  let digits = toWesternDigits(number.trim());
  digits = digits.replace(/[ \-.()\u00A0]/g, "");

  if (digits.startsWith("+")) {
    digits = digits.slice(1);
  }

  if (!/^[0-9]+$/.test(digits)) {
    return null;
  }

  // 00966 5xxxxxxxx -> 5xxxxxxxx
  if (digits.startsWith("00966")) {
    digits = digits.slice(5);
  } else if (digits.startsWith("966") && digits.length === 12) {
    // 966 5xxxxxxxx -> 5xxxxxxxx
    digits = digits.slice(3);
  }

  // Bare national number without trunk 0: 5xxxxxxxx -> 05xxxxxxxx
  if (digits.length === 9 && digits.startsWith("5")) {
    digits = "0" + digits;
  }

  if (digits.length !== 10 || !digits.startsWith("05")) {
    return null;
  }

  if (!(digits.slice(0, 3) in OPERATORS)) {
    return null;
  }

  return digits;
}

/**
 * Normalize a number to E.164 format (+966 followed by 9 digits),
 * or return null when it is not a valid Saudi mobile number.
 */
export function normalizeSaudiMobile(
  number: string | null | undefined,
): string | null {
  const local = saudiMobileToLocal(number);
  return local === null ? null : "+966" + local.slice(1);
}

export function isValidSaudiMobile(
  number: string | null | undefined,
): boolean {
  return saudiMobileToLocal(number) !== null;
}

/**
 * The operator the number range was originally allocated to,
 * or null for invalid numbers. Portability may have moved the
 * number to another operator since.
 */
export function saudiMobileOperator(
  number: string | null | undefined,
): string | null {
  const local = saudiMobileToLocal(number);
  return local === null ? null : (OPERATORS[local.slice(0, 3)] as string);
}

/**
 * Human-readable local grouping, e.g. "0501 234 567".
 * Returns null for invalid numbers.
 */
export function formatSaudiMobileLocal(
  number: string | null | undefined,
): string | null {
  const local = saudiMobileToLocal(number);
  if (local === null) {
    return null;
  }
  return `${local.slice(0, 4)} ${local.slice(4, 7)} ${local.slice(7)}`;
}

/**
 * Human-readable international grouping, e.g. "+966 50 123 4567".
 * Returns null for invalid numbers.
 */
export function formatSaudiMobileInternational(
  number: string | null | undefined,
): string | null {
  const local = saudiMobileToLocal(number);
  if (local === null) {
    return null;
  }
  const national = local.slice(1);
  return `+966 ${national.slice(0, 2)} ${national.slice(2, 5)} ${national.slice(5)}`;
}

/** Namespace-style access, mirroring the PHP `SaudiMobile` class. */
export const SaudiMobile = {
  normalize: normalizeSaudiMobile,
  toLocal: saudiMobileToLocal,
  isValid: isValidSaudiMobile,
  operator: saudiMobileOperator,
  formatLocal: formatSaudiMobileLocal,
  formatInternational: formatSaudiMobileInternational,
} as const;
