import { toWesternDigits } from "./digits.js";

/**
 * IBAN validation and formatting for Arab-country bank accounts
 * (Egypt, Saudi Arabia, UAE, Kuwait, Qatar, Bahrain, Jordan,
 * Lebanon, Palestine, Iraq, Tunisia, Morocco, Algeria, Libya,
 * Sudan, Mauritania), using the ISO 13616 mod-97 check.
 *
 * Validation proves the number is well-formed and typo-free; it
 * does not prove the account exists. Other countries are checked
 * structurally (length 15-34 + mod-97) without a length table.
 */

/** Official IBAN lengths for the supported Arab countries. */
const IBAN_LENGTHS: Readonly<Record<string, number>> = {
  EG: 29, SA: 24, AE: 23, KW: 30, QA: 29, BH: 22, JO: 30, LB: 28,
  PS: 29, IQ: 23, TN: 24, MA: 28, DZ: 24, LY: 25, SD: 18, MR: 27,
};

/**
 * Strip spaces/dashes, convert Arabic-Indic digits, and uppercase.
 * Returns `null` for empty input; does not validate the checksum.
 *
 * @example
 * normalizeIban("eg16 0001 0001 0000 0000 0000 0000 1");
 * // "EG160001000100000000000000001"
 */
export function normalizeIban(
  value: string | null | undefined,
): string | null {
  if (value === null || value === undefined) {
    return null;
  }
  const cleaned = toWesternDigits(value)
    .replace(/[\s-]/g, "")
    .toUpperCase();
  return cleaned === "" ? null : cleaned;
}

function mod97(value: string): number {
  let remainder = 0;
  for (const char of value) {
    const digits =
      char >= "A" && char <= "Z"
        ? String(char.charCodeAt(0) - 55)
        : char;
    for (const digit of digits) {
      remainder = (remainder * 10 + Number(digit)) % 97;
    }
  }
  return remainder;
}

/**
 * Whether the value is a valid IBAN: correct country length (for
 * the supported Arab countries) and a passing mod-97 checksum.
 * Spaces, dashes, lowercase and Arabic-Indic digits are accepted.
 */
export function isValidIban(value: string | null | undefined): boolean {
  const iban = normalizeIban(value);
  if (iban === null || !/^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(iban)) {
    return false;
  }
  const country = iban.slice(0, 2);
  const expectedLength = IBAN_LENGTHS[country];
  if (expectedLength !== undefined) {
    if (iban.length !== expectedLength) {
      return false;
    }
  } else if (iban.length < 15 || iban.length > 34) {
    return false;
  }
  return mod97(iban.slice(4) + iban.slice(0, 4)) === 1;
}

/** Two-letter country code of a normalized IBAN, or `null`. */
export function ibanCountry(value: string | null | undefined): string | null {
  const iban = normalizeIban(value);
  if (iban === null || !/^[A-Z]{2}\d{2}/.test(iban)) {
    return null;
  }
  return iban.slice(0, 2);
}

/**
 * Group an IBAN in blocks of four for display, the way banks print
 * it. Returns `null` when the IBAN is not valid — never pretty-
 * print a number that failed its checksum.
 *
 * @example
 * formatIban("SA0380000000608010167519");
 * // "SA03 8000 0000 6080 1016 7519"
 */
export function formatIban(value: string | null | undefined): string | null {
  if (!isValidIban(value)) {
    return null;
  }
  const iban = normalizeIban(value) as string;
  return iban.replace(/(.{4})/g, "$1 ").trim();
}

/** Country codes with a known official IBAN length in this module. */
export function ibanCountries(): string[] {
  return Object.keys(IBAN_LENGTHS);
}

/** Namespace-style access. */
export const Iban = {
  normalize: normalizeIban,
  isValid: isValidIban,
  format: formatIban,
  country: ibanCountry,
  countries: ibanCountries,
} as const;

/** Mask the middle of an IBAN for display, keeping country/check digits and last four. */
export function maskIban(input: string): string {
  const iban = normalizeIban(input) ?? "";
  if (iban.length <= 8) return iban;
  const masked = iban.slice(0, 4) + "*".repeat(iban.length - 8) + iban.slice(-4);
  return masked.replace(/(.{4})/g, "$1 ").trim();
}
