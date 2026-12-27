import { pluralLabel } from "./plural.js";

/**
 * Word counts, reading time and safe truncation for Arabic
 * articles and product descriptions. Truncation counts grapheme
 * clusters, so a letter carrying diacritics (بِ) or an emoji is
 * never cut in half the way a naive `slice()` cuts it.
 */

export interface TruncateArabicTextOptions {
  /** Marker appended when text was cut (default "…"). */
  ellipsis?: string;
  /**
   * Cut at the last word boundary inside the limit instead of
   * mid-word (default true). Falls back to a hard cut when the
   * first word alone exceeds the limit.
   */
  wordBoundary?: boolean;
}

function graphemes(text: string): string[] {
  if (typeof Intl.Segmenter === "function") {
    const segmenter = new Intl.Segmenter("ar", { granularity: "grapheme" });
    return [...segmenter.segment(text)].map((part) => part.segment);
  }
  return Array.from(text);
}

/**
 * Number of words in the text (sequences of letters/digits;
 * punctuation alone does not count).
 *
 * @example
 * countArabicWords("بسم الله الرحمن الرحيم"); // 4
 */
export function countArabicWords(text: string): number {
  return text.match(/[\p{L}\p{N}]+/gu)?.length ?? 0;
}

/**
 * Estimated reading time in whole minutes (minimum 1 for any
 * non-empty text, 0 for empty). Arabic prose averages roughly
 * 180 words per minute; pass `wordsPerMinute` to tune.
 */
export function arabicReadingTimeMinutes(
  text: string,
  wordsPerMinute = 180,
): number {
  const words = countArabicWords(text);
  if (words === 0) {
    return 0;
  }
  const rate = wordsPerMinute > 0 ? wordsPerMinute : 180;
  return Math.max(1, Math.ceil(words / rate));
}

/**
 * Reading-time label with correct plural forms:
 * "دقيقة قراءة", "دقيقتا قراءة", "5 دقائق قراءة".
 */
export function arabicReadingTimeLabel(
  text: string,
  options: { wordsPerMinute?: number; arabicDigits?: boolean } = {},
): string {
  const minutes = arabicReadingTimeMinutes(text, options.wordsPerMinute);
  if (minutes === 0) {
    return "أقل من دقيقة قراءة";
  }
  const label = pluralLabel(
    minutes,
    {
      one: "دقيقة",
      two: "دقيقتا",
      few: "دقائق",
      many: "دقيقة",
      other: "دقيقة",
    },
    { arabicDigits: options.arabicDigits ?? false },
  );
  return `${label} قراءة`;
}

/**
 * Truncate text to at most `maxLength` grapheme clusters including
 * the ellipsis. Text that already fits is returned unchanged.
 * Throws RangeError for a non-positive limit.
 *
 * @example
 * truncateArabicText("عيادات الأسنان الحديثة في بني سويف", 12);
 * // "عيادات…"
 */
export function truncateArabicText(
  text: string,
  maxLength: number,
  options: TruncateArabicTextOptions = {},
): string {
  if (!Number.isInteger(maxLength) || maxLength < 1) {
    throw new RangeError(`maxLength must be a positive integer, got ${maxLength}.`);
  }
  const ellipsis = options.ellipsis ?? "…";
  const clusters = graphemes(text);
  if (clusters.length <= maxLength) {
    return text;
  }
  const budget = Math.max(0, maxLength - graphemes(ellipsis).length);
  let cut = clusters.slice(0, budget).join("");
  if (options.wordBoundary ?? true) {
    const lastSpace = cut.lastIndexOf(" ");
    if (lastSpace > 0) {
      cut = cut.slice(0, lastSpace);
    }
  }
  return cut.trimEnd() + ellipsis;
}

/** Namespace-style access. */
export const ArabicTextMetrics = {
  countWords: countArabicWords,
  readingTimeMinutes: arabicReadingTimeMinutes,
  readingTimeLabel: arabicReadingTimeLabel,
  truncate: truncateArabicText,
} as const;
