/**
 * Arabic ordinal words (الأول، الثاني، الثالث…) for rankings,
 * floors, editions, school grades and "the first 3 winners" copy —
 * the forms people otherwise hard-code wrong past ten.
 *
 * Supported range is 1-99, masculine and feminine. Above that,
 * Arabic switches to constructions like "الحادي بعد المئة" that
 * depend on the noun, so this throws instead of guessing.
 */

export interface ArabicOrdinalOptions {
  /** Gender of the noun being ordered (default "masculine"). */
  gender?: "masculine" | "feminine";
}

const ONES_MASCULINE = [
  "", "الأول", "الثاني", "الثالث", "الرابع",
  "الخامس", "السادس", "السابع", "الثامن", "التاسع",
] as const;

const ONES_FEMININE = [
  "", "الأولى", "الثانية", "الثالثة", "الرابعة",
  "الخامسة", "السادسة", "السابعة", "الثامنة", "التاسعة",
] as const;

/** 11-19 first element, without the definite article (الحادي عشر). */
const TEEN_FIRST_MASCULINE = [
  "الحادي", "الثاني", "الثالث", "الرابع", "الخامس",
  "السادس", "السابع", "الثامن", "التاسع",
] as const;

const TEEN_FIRST_FEMININE = [
  "الحادية", "الثانية", "الثالثة", "الرابعة", "الخامسة",
  "السادسة", "السابعة", "الثامنة", "التاسعة",
] as const;

const TENS = [
  "", "", "العشرون", "الثلاثون", "الأربعون",
  "الخمسون", "الستون", "السبعون", "الثمانون", "التسعون",
] as const;

/**
 * The ordinal word for a rank from 1 to 99.
 * Throws RangeError outside that range.
 *
 * @example
 * arabicOrdinal(1);                          // "الأول"
 * arabicOrdinal(1, { gender: "feminine" });  // "الأولى"
 * arabicOrdinal(11);                         // "الحادي عشر"
 * arabicOrdinal(21);                         // "الحادي والعشرون"
 * arabicOrdinal(23, { gender: "feminine" }); // "الثالثة والعشرون"
 */
export function arabicOrdinal(
  rank: number,
  options: ArabicOrdinalOptions = {},
): string {
  if (!Number.isInteger(rank) || rank < 1 || rank > 99) {
    throw new RangeError(`Rank must be an integer between 1 and 99, got ${rank}.`);
  }
  const feminine = options.gender === "feminine";
  const ones = feminine ? ONES_FEMININE : ONES_MASCULINE;

  if (rank < 10) {
    return ones[rank] as string;
  }
  if (rank === 10) {
    return feminine ? "العاشرة" : "العاشر";
  }
  if (rank < 20) {
    const first = feminine ? TEEN_FIRST_FEMININE : TEEN_FIRST_MASCULINE;
    return `${first[rank - 11]} ${feminine ? "عشرة" : "عشر"}`;
  }
  const unit = rank % 10;
  const ten = Math.floor(rank / 10);
  if (unit === 0) {
    return TENS[ten] as string;
  }
  const first =
    unit === 1
      ? feminine
        ? "الحادية"
        : "الحادي"
      : (ones[unit] as string);
  return `${first} و${TENS[ten]}`;
}

/** Namespace-style access. */
export const Ordinal = {
  word: arabicOrdinal,
} as const;
