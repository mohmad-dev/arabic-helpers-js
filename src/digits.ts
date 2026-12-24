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

/** Namespace-style access, mirroring the PHP `Digits` class. */
export const Digits = {
  toWestern: toWesternDigits,
  toArabicIndic: toArabicIndicDigits,
  toExtendedArabicIndic: toExtendedArabicIndicDigits,
  containsArabicDigits,
} as const;
