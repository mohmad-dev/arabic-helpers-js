/**
 * Convert between Western digits (0-9), Arabic-Indic digits (٠١٢٣٤٥٦٧٨٩,
 * U+0660..U+0669) and Extended Arabic-Indic digits (۰۱۲۳۴۵۶۷۸۹, U+06F0..U+06F9).
 */

const WESTERN = "0123456789";
const ARABIC_INDIC = "٠١٢٣٤٥٦٧٨٩";
const EXTENDED_ARABIC_INDIC = "۰۱۲۳۴۵۶۷۸۹";

/**
 * Convert any Arabic-Indic or Extended Arabic-Indic digits in `value`
 * to Western digits. All other characters are left untouched.
 */
export function toWesternDigits(value: string): string {
  return value.replace(/[٠-٩۰-۹]/g, (digit) => {
    const arabicIndex = ARABIC_INDIC.indexOf(digit);
    if (arabicIndex !== -1) {
      return WESTERN[arabicIndex] as string;
    }
    return WESTERN[EXTENDED_ARABIC_INDIC.indexOf(digit)] as string;
  });
}

/**
 * Convert Western digits in `value` to Arabic-Indic digits (٠١٢٣…).
 * All other characters are left untouched.
 */
export function toArabicIndicDigits(value: string): string {
  return value.replace(/[0-9]/g, (digit) => ARABIC_INDIC[Number(digit)] as string);
}

/**
 * Convert Western digits in `value` to Extended Arabic-Indic digits (۰۱۲۳…),
 * as commonly used in Persian and Urdu.
 */
export function toExtendedArabicIndicDigits(value: string): string {
  return value.replace(
    /[0-9]/g,
    (digit) => EXTENDED_ARABIC_INDIC[Number(digit)] as string,
  );
}

/**
 * Whether `value` contains at least one Arabic-Indic or
 * Extended Arabic-Indic digit.
 */
export function containsArabicDigits(value: string): boolean {
  return /[٠-٩۰-۹]/.test(value);
}

/**
 * Parse a number written with Arabic-Indic or Extended Arabic-Indic
 * digits, Arabic separators (٫ decimal U+066B, ٬ thousands U+066C),
 * Western separators, or a mix — the inverse of the formatting
 * helpers, for values users type or paste back from a localized UI.
 *
 * Accepts an optional sign (`-`, `+`, or U+2212 minus), thousands
 * separators, surrounding whitespace, and a trailing percent sign
 * (`%` or `٪`), which divides by 100. Returns `null` for anything
 * that is not a single well-formed number (empty, letters, two
 * decimal points, `null`/`undefined`) instead of `NaN`, so callers
 * can validate form input with a plain null check.
 *
 * @example
 * parseArabicNumber("١٬٢٣٤٫٥٠"); // 1234.5
 * parseArabicNumber("1,234.50"); // 1234.5
 * parseArabicNumber("٥٠٪");      // 0.5
 * parseArabicNumber("12abc");    // null
 */
export function parseArabicNumber(
  value: string | number | null | undefined,
): number | null {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : null;
  }
  if (value === null || value === undefined) {
    return null;
  }

  let text = toWesternDigits(value.trim())
    .replace(/\u2212/g, "-") // minus sign -> hyphen-minus
    .replace(/\u066C/g, ",") // Arabic thousands separator
    .replace(/\u066B/g, "."); // Arabic decimal separator

  let percent = false;
  if (/[%٪]$/.test(text)) {
    percent = true;
    text = text.slice(0, -1).trim();
  }

  // Thousands separators are only valid in groups of three, so
  // "1,23" or "12,34,567" are rejected instead of silently mangled.
  const match = /^([+-]?)(?:(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d+))?|\.(\d+))$/.exec(
    text,
  );
  if (match === null) {
    return null;
  }

  const [, sign, integerPart, fractionPart, bareFraction] = match;
  const normalized = `${sign}${(integerPart ?? "0").replace(/,/g, "")}.${
    fractionPart ?? bareFraction ?? "0"
  }`;
  const parsed = Number(normalized);
  if (!Number.isFinite(parsed)) {
    return null;
  }
  return percent ? parsed / 100 : parsed;
}

/** Namespace-style access, mirroring the PHP `Digits` class. */
export const Digits = {
  toWestern: toWesternDigits,
  toArabicIndic: toArabicIndicDigits,
  toExtendedArabicIndic: toExtendedArabicIndicDigits,
  containsArabicDigits,
  parse: parseArabicNumber,
} as const;
