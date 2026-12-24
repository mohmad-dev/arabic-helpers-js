import { toWesternDigits } from "./digits.js";

/**
 * Normalize and validate Egyptian mobile numbers.
 *
 * Valid Egyptian mobile numbers are 11 digits locally (01xxxxxxxxx) where
 * the third digit identifies the original operator range:
 * 010 Vodafone Egypt, 011 e& Egypt (Etisalat), 012 Orange Egypt, 015 WE.
 * Note that mobile number portability means the prefix no longer guarantees
 * the current operator.
 */

const OPERATORS: Record<string, string> = {
  "010": "Vodafone Egypt",
  "011": "e& Egypt",
  "012": "Orange Egypt",
  "015": "WE",
};

/**
 * Normalize a number to local format (01xxxxxxxxx, 11 digits),
 * or return null when it is not a valid Egyptian mobile number.
 *
 * Accepts local (01012345678), international (+20 101 234 5678),
 * 0020-prefixed and bare country-code (201012345678) forms, with
 * spaces, dashes, dots, parentheses and Arabic-Indic digits.
 */
export function egyptianMobileToLocal(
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

  // 0020 1xxxxxxxxx -> 1xxxxxxxxx
  if (digits.startsWith("0020")) {
    digits = digits.slice(4);
  } else if (digits.startsWith("20") && digits.length === 12) {
    // 20 1xxxxxxxxx -> 1xxxxxxxxx
    digits = digits.slice(2);
  }

  // Bare national number without trunk 0: 1xxxxxxxxx -> 01xxxxxxxxx
  if (digits.length === 10 && digits.startsWith("1")) {
    digits = "0" + digits;
  }

  if (digits.length !== 11 || !digits.startsWith("01")) {
    return null;
  }

  if (!(digits.slice(0, 3) in OPERATORS)) {
    return null;
  }

  return digits;
}

/**
 * Normalize a number to E.164 format (+20 followed by 10 digits),
 * or return null when it is not a valid Egyptian mobile number.
 */
export function normalizeEgyptianMobile(
  number: string | null | undefined,
): string | null {
  const local = egyptianMobileToLocal(number);
  return local === null ? null : "+20" + local.slice(1);
}

export function isValidEgyptianMobile(
  number: string | null | undefined,
): boolean {
  return egyptianMobileToLocal(number) !== null;
}

/**
 * The operator the number range was originally allocated to,
 * or null for invalid numbers. Portability may have moved the
 * number to another operator since.
 */
export function egyptianMobileOperator(
  number: string | null | undefined,
): string | null {
  const local = egyptianMobileToLocal(number);
  return local === null ? null : (OPERATORS[local.slice(0, 3)] as string);
}

/**
 * Human-readable local grouping, e.g. "0101 234 5678".
 * Returns null for invalid numbers.
 */
export function formatEgyptianMobileLocal(
  number: string | null | undefined,
): string | null {
  const local = egyptianMobileToLocal(number);
  if (local === null) {
    return null;
  }
  return `${local.slice(0, 4)} ${local.slice(4, 7)} ${local.slice(7)}`;
}

/**
 * Human-readable international grouping, e.g. "+20 101 234 5678".
 * Returns null for invalid numbers.
 */
export function formatEgyptianMobileInternational(
  number: string | null | undefined,
): string | null {
  const local = egyptianMobileToLocal(number);
  if (local === null) {
    return null;
  }
  const national = local.slice(1);
  return `+20 ${national.slice(0, 3)} ${national.slice(3, 6)} ${national.slice(6)}`;
}

/** Namespace-style access, mirroring the PHP `EgyptianMobile` class. */
export const EgyptianMobile = {
  normalize: normalizeEgyptianMobile,
  toLocal: egyptianMobileToLocal,
  isValid: isValidEgyptianMobile,
  operator: egyptianMobileOperator,
  formatLocal: formatEgyptianMobileLocal,
  formatInternational: formatEgyptianMobileInternational,
} as const;
