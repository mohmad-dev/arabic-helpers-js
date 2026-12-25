import { toArabicIndicDigits } from "./digits.js";

/**
 * Arabic Gregorian month and weekday names, with Egyptian dialect
 * month variants (يناير، فبراير، مارس...) alongside the standard
 * Levantine/Gulf names (كانون الثاني، شباط، آذار...).
 *
 * This formats Gregorian dates only; it does not convert to Hijri.
 * Dates are read in local time, like the PHP package's DateTime.
 */

export type ArabicMonthVariant = "egyptian" | "standard";

export interface FormatArabicDateOptions {
  /** "egyptian" (default) or "standard" month names. */
  variant?: ArabicMonthVariant;
  /** Prefix the Arabic weekday name, e.g. "الجمعة، 25 ديسمبر 2026". */
  withWeekday?: boolean;
  /** Render day/year with Arabic-Indic digits: "٢٥ ديسمبر ٢٠٢٦". */
  arabicDigits?: boolean;
}

/** Standard (Levantine/Gulf) month names, index 0 = January. */
const MONTHS_STANDARD = [
  "كانون الثاني", "شباط", "آذار", "نيسان",
  "أيار", "حزيران", "تموز", "آب",
  "أيلول", "تشرين الأول", "تشرين الثاني", "كانون الأول",
] as const;

/** Egyptian month names, index 0 = January. */
const MONTHS_EGYPTIAN = [
  "يناير", "فبراير", "مارس", "أبريل",
  "مايو", "يونيو", "يوليو", "أغسطس",
  "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر",
] as const;

/** Weekday names keyed by Date.getDay() (0 = Sunday). */
const WEEKDAYS = [
  "الأحد", "الاثنين", "الثلاثاء", "الأربعاء",
  "الخميس", "الجمعة", "السبت",
] as const;

/**
 * Arabic name of a Gregorian month (1-12).
 * Throws RangeError for a month outside 1-12 or an unknown variant.
 */
export function arabicMonthName(
  month: number,
  variant: ArabicMonthVariant = "egyptian",
): string {
  let names: readonly string[];
  if (variant === "egyptian") {
    names = MONTHS_EGYPTIAN;
  } else if (variant === "standard") {
    names = MONTHS_STANDARD;
  } else {
    throw new RangeError(
      `Unknown variant '${variant}', expected 'egyptian' or 'standard'.`,
    );
  }

  if (!Number.isInteger(month) || month < 1 || month > 12) {
    throw new RangeError(`Month must be between 1 and 12, got ${month}.`);
  }

  return names[month - 1] as string;
}

function assertValidDate(date: Date): void {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw new RangeError("Expected a valid Date.");
  }
}

/** Arabic weekday name for a date, e.g. "الجمعة". */
export function arabicWeekdayName(date: Date): string {
  assertValidDate(date);
  return WEEKDAYS[date.getDay()] as string;
}

/**
 * Format a date in Arabic, e.g. "25 ديسمبر 2026", or with
 * { withWeekday: true } "الجمعة، 25 ديسمبر 2026". Pass
 * { arabicDigits: true } for Arabic-Indic digits: "٢٥ ديسمبر ٢٠٢٦".
 */
export function formatArabicDate(
  date: Date,
  options: FormatArabicDateOptions = {},
): string {
  assertValidDate(date);
  const { variant = "egyptian", withWeekday = false, arabicDigits = false } =
    options;

  let text = `${date.getDate()} ${arabicMonthName(date.getMonth() + 1, variant)} ${date.getFullYear()}`;

  if (withWeekday) {
    text = `${arabicWeekdayName(date)}، ${text}`;
  }

  return arabicDigits ? toArabicIndicDigits(text) : text;
}

/** Namespace-style access, mirroring the PHP `ArabicDate` class. */
export const ArabicDate = {
  monthName: arabicMonthName,
  weekdayName: arabicWeekdayName,
  format: formatArabicDate,
} as const;
