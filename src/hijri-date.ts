import { toArabicIndicDigits, toWesternDigits } from "./digits.js";

/**
 * Hijri (Islamic) date formatting via the platform's own calendar
 * data (`Intl.DateTimeFormat` with the Umm al-Qura calendar, the
 * official calendar of Saudi Arabia) — no conversion tables to
 * ship or keep updated, and it agrees with what phones show.
 *
 * Note the Umm al-Qura calendar is calculated in advance; a local
 * moon-sighting announcement can still differ by a day.
 */

export interface HijriDateParts {
  day: number;
  /** 1-12, Muharram = 1. */
  month: number;
  monthName: string;
  year: number;
}

export interface FormatHijriDateOptions {
  /** Render day/year with Arabic-Indic digits: "١ رمضان ١٤٤٥ هـ". */
  arabicDigits?: boolean;
  /** Append the era marker "هـ" (default true). */
  withEra?: boolean;
  /**
   * IANA time zone the date is read in (default: the runtime's
   * local zone). Pass "UTC" for deterministic server rendering.
   */
  timeZone?: string;
}

const MONTH_NAMES = [
  "محرم", "صفر", "ربيع الأول", "ربيع الآخر",
  "جمادى الأولى", "جمادى الآخرة", "رجب", "شعبان",
  "رمضان", "شوال", "ذو القعدة", "ذو الحجة",
] as const;

/** Arabic name of a Hijri month (1-12). Throws RangeError outside 1-12. */
export function hijriMonthName(month: number): string {
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    throw new RangeError(`Month must be between 1 and 12, got ${month}.`);
  }
  return MONTH_NAMES[month - 1] as string;
}

function assertValidDate(date: Date): void {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw new RangeError("Expected a valid Date.");
  }
}

/**
 * The Hijri day/month/year of a Gregorian date.
 *
 * @example
 * hijriDateParts(new Date(Date.UTC(2024, 2, 11, 12)), { timeZone: "UTC" });
 * // { day: 1, month: 9, monthName: "رمضان", year: 1445 }
 */
export function hijriDateParts(
  date: Date,
  options: { timeZone?: string } = {},
): HijriDateParts {
  assertValidDate(date);
  const parts = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
    day: "numeric",
    month: "numeric",
    year: "numeric",
    timeZone: options.timeZone,
  }).formatToParts(date);

  const read = (type: string): number => {
    const part = parts.find((candidate) => candidate.type === type);
    return Number(toWesternDigits(part?.value ?? ""));
  };
  const month = read("month");
  return {
    day: read("day"),
    month,
    monthName: hijriMonthName(month),
    year: read("year"),
  };
}

/**
 * Format a date in Hijri, e.g. "1 رمضان 1445 هـ".
 *
 * @example
 * formatHijriDate(new Date(Date.UTC(2024, 2, 11, 12)), { timeZone: "UTC" });
 * // "1 رمضان 1445 هـ"
 */
export function formatHijriDate(
  date: Date,
  options: FormatHijriDateOptions = {},
): string {
  const { day, monthName, year } = hijriDateParts(date, {
    timeZone: options.timeZone,
  });
  let text = `${day} ${monthName} ${year}`;
  if (options.withEra ?? true) {
    text += " هـ";
  }
  return options.arabicDigits ? toArabicIndicDigits(text) : text;
}

/** Namespace-style access. */
export const HijriDate = {
  format: formatHijriDate,
  parts: hijriDateParts,
  monthName: hijriMonthName,
} as const;

/** Short alias kept for compatibility with earlier releases. */
export function formatHijri(
  date: Date,
  locale = "ar-SA-u-ca-islamic",
): string {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

/** Day/month/year parts; see {@link hijriDateParts} for month names. */
export function hijriParts(date: Date): {
  day: number;
  month: number;
  year: number;
} {
  const { day, month, year } = hijriDateParts(date);
  return { day, month, year };
}
