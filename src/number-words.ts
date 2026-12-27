import { parseArabicNumber } from "./digits.js";

/**
 * Arabic number words (تفقيط) for invoices, cheques, contracts and
 * receipts, where the amount must also be written out in words:
 * 1234 -> "ألف ومئتان وأربعة وثلاثون".
 *
 * Integers only, from -999,999,999,999 to 999,999,999,999. This is
 * the standalone (masculine) form by default; pass
 * `{ gender: "feminine" }` when the counted noun is feminine
 * (e.g. 3 -> "ثلاث" for ثلاث سيارات, not "ثلاثة").
 */

export interface NumberToArabicWordsOptions {
  /** Gender of the counted noun (default "masculine"). */
  gender?: "masculine" | "feminine";
}

const ONES_MASCULINE = [
  "", "واحد", "اثنان", "ثلاثة", "أربعة",
  "خمسة", "ستة", "سبعة", "ثمانية", "تسعة",
] as const;

const ONES_FEMININE = [
  "", "واحدة", "اثنتان", "ثلاث", "أربع",
  "خمس", "ست", "سبع", "ثماني", "تسع",
] as const;

const TEENS_MASCULINE = [
  "عشرة", "أحد عشر", "اثنا عشر", "ثلاثة عشر", "أربعة عشر",
  "خمسة عشر", "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر",
] as const;

const TEENS_FEMININE = [
  "عشر", "إحدى عشرة", "اثنتا عشرة", "ثلاث عشرة", "أربع عشرة",
  "خمس عشرة", "ست عشرة", "سبع عشرة", "ثماني عشرة", "تسع عشرة",
] as const;

const TENS = [
  "", "", "عشرون", "ثلاثون", "أربعون",
  "خمسون", "ستون", "سبعون", "ثمانون", "تسعون",
] as const;

const HUNDREDS = [
  "", "مئة", "مئتان", "ثلاثمئة", "أربعمئة",
  "خمسمئة", "ستمئة", "سبعمئة", "ثمانمئة", "تسعمئة",
] as const;

/** Scale words: [singular, dual, 3-10 plural, 11-99 accusative]. */
const SCALES: ReadonlyArray<readonly [string, string, string, string]> = [
  ["ألف", "ألفان", "آلاف", "ألفًا"],
  ["مليون", "مليونان", "ملايين", "مليونًا"],
  ["مليار", "ملياران", "مليارات", "مليارًا"],
];

const MAX = 999_999_999_999;

function underThousand(
  value: number,
  gender: "masculine" | "feminine",
): string {
  const ones = gender === "feminine" ? ONES_FEMININE : ONES_MASCULINE;
  const teens = gender === "feminine" ? TEENS_FEMININE : TEENS_MASCULINE;
  const parts: string[] = [];

  const hundreds = Math.floor(value / 100);
  const rest = value % 100;
  if (hundreds > 0) {
    parts.push(HUNDREDS[hundreds] as string);
  }
  if (rest >= 10 && rest <= 19) {
    parts.push(teens[rest - 10] as string);
  } else {
    const unit = rest % 10;
    const ten = Math.floor(rest / 10);
    if (unit > 0) {
      parts.push(ones[unit] as string);
    }
    if (ten > 0) {
      parts.push(TENS[ten] as string);
    }
  }
  return parts.join(" و");
}

function scaleGroup(
  value: number,
  scaleIndex: number,
): string {
  const [singular, dual, plural, accusative] = SCALES[scaleIndex] as
    readonly [string, string, string, string];
  if (value === 1) {
    return singular;
  }
  if (value === 2) {
    return dual;
  }
  // The counted scale noun is masculine, so its multiplier always
  // takes the masculine form (ثلاثة آلاف, أحد عشر مليونًا) whatever
  // gender the final noun is.
  const words = underThousand(value, "masculine");
  // The scale noun's form follows the last two digits of the
  // multiplier (تمييز العدد): 3-10 takes the plural (ثلاثة آلاف,
  // مئة وثلاثة آلاف), 11-99 the accusative (أحد عشر ألفًا), and
  // 0/1/2 the singular genitive (مئة ألف, مئة وواحد ألف).
  const lastTwo = value % 100;
  if (lastTwo >= 3 && lastTwo <= 10) {
    return `${words} ${plural}`;
  }
  if (lastTwo >= 11) {
    return `${words} ${accusative}`;
  }
  // مئتان drops its noon when directly annexed: مئتا ألف.
  const annexed = words === "مئتان" ? "مئتا" : words;
  return `${annexed} ${singular}`;
}

/**
 * Write an integer out in Arabic words.
 *
 * Accepts a number or a numeric string in Western or Arabic-Indic
 * digits ("١٢٣٤"). Throws RangeError for non-integers, non-numeric
 * input, or magnitudes above 999,999,999,999 — a silently wrong
 * tafqeet on a cheque is worse than a loud error.
 *
 * @example
 * numberToArabicWords(0);      // "صفر"
 * numberToArabicWords(21);     // "واحد وعشرون"
 * numberToArabicWords(1234);   // "ألف ومئتان وأربعة وثلاثون"
 * numberToArabicWords(3000);   // "ثلاثة آلاف"
 * numberToArabicWords(3, { gender: "feminine" }); // "ثلاث"
 * numberToArabicWords(-5);     // "سالب خمسة"
 */
export function numberToArabicWords(
  value: number | string,
  options: NumberToArabicWordsOptions = {},
): string {
  const parsed = parseArabicNumber(value);
  if (parsed === null || !Number.isInteger(parsed) || Math.abs(parsed) > MAX) {
    throw new RangeError(
      `Expected an integer between -${MAX} and ${MAX}, got ${value}.`,
    );
  }
  if (parsed === 0) {
    return "صفر";
  }
  const gender = options.gender ?? "masculine";
  const sign = parsed < 0 ? "سالب " : "";
  let remaining = Math.abs(parsed);

  const groups: string[] = [];
  for (let scale = SCALES.length; scale >= 1; scale--) {
    const divisor = 1000 ** scale;
    const group = Math.floor(remaining / divisor);
    if (group > 0) {
      groups.push(scaleGroup(group, scale - 1));
      remaining %= divisor;
    }
  }
  if (remaining > 0) {
    groups.push(underThousand(remaining, gender));
  }
  return sign + groups.join(" و");
}

/** Namespace-style access. */
export const NumberWords = {
  toWords: numberToArabicWords,
} as const;
