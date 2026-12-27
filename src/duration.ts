import { pluralLabel, type PluralForms } from "./plural.js";

/**
 * Human durations in Arabic with correct plural forms, for course
 * lengths, delivery estimates, session timers and media players:
 * 5400 seconds -> "ساعة و30 دقيقة", not "1.5 ساعة" or "90 دقيقة".
 */

export interface FormatArabicDurationOptions {
  /**
   * Largest number of units to show (default 2): 90061 seconds is
   * "يوم وساعة" with 2, "يوم وساعة ودقيقة" with 3.
   */
  maxUnits?: number;
  /** Render counts with Arabic-Indic digits. */
  arabicDigits?: boolean;
  /** Include a seconds unit for sub-minute remainders (default true). */
  includeSeconds?: boolean;
}

const UNITS: ReadonlyArray<{ seconds: number; forms: PluralForms }> = [
  {
    seconds: 86400,
    forms: { one: "يوم", two: "يومان", few: "أيام", many: "يومًا", other: "يوم" },
  },
  {
    seconds: 3600,
    forms: { one: "ساعة", two: "ساعتان", few: "ساعات", many: "ساعة", other: "ساعة" },
  },
  {
    seconds: 60,
    forms: { one: "دقيقة", two: "دقيقتان", few: "دقائق", many: "دقيقة", other: "دقيقة" },
  },
  {
    seconds: 1,
    forms: { one: "ثانية", two: "ثانيتان", few: "ثوانٍ", many: "ثانية", other: "ثانية" },
  },
];

/**
 * Format a duration given in seconds. Fractional seconds are
 * rounded to the nearest second. Negative durations get a
 * "سالب " prefix. Throws RangeError for NaN/Infinity.
 *
 * @example
 * formatArabicDuration(45);    // "45 ثانية"
 * formatArabicDuration(120);   // "دقيقتان"
 * formatArabicDuration(5400);  // "ساعة و30 دقيقة"
 * formatArabicDuration(90061); // "يوم وساعة"
 * formatArabicDuration(0);     // "0 ثانية"
 */
export function formatArabicDuration(
  totalSeconds: number,
  options: FormatArabicDurationOptions = {},
): string {
  if (!Number.isFinite(totalSeconds)) {
    throw new RangeError(`Duration must be finite, got ${totalSeconds}.`);
  }
  const maxUnits = Math.max(1, Math.trunc(options.maxUnits ?? 2));
  const arabicDigits = options.arabicDigits ?? false;
  const sign = totalSeconds < 0 ? "سالب " : "";
  let remaining = Math.round(Math.abs(totalSeconds));

  const units =
    options.includeSeconds === false ? UNITS.slice(0, 3) : UNITS;
  const parts: string[] = [];
  for (const unit of units) {
    if (parts.length >= maxUnits) {
      break;
    }
    const value = Math.floor(remaining / unit.seconds);
    if (value > 0) {
      parts.push(pluralLabel(value, unit.forms, { arabicDigits }));
      remaining -= value * unit.seconds;
    }
  }
  if (parts.length === 0) {
    const smallest = units[units.length - 1] as (typeof UNITS)[number];
    parts.push(pluralLabel(0, smallest.forms, { arabicDigits, alwaysShowCount: true }));
  }
  return sign + parts.join(" و");
}

/** Namespace-style access. */
export const Duration = {
  format: formatArabicDuration,
} as const;
