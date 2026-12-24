import { removeDiacritics } from "./arabic-text.js";
import { toWesternDigits } from "./digits.js";

/**
 * URL slugs from Arabic (and mixed Arabic/Latin) titles.
 *
 * Arabic letters are transliterated to Latin so slugs stay ASCII and
 * shareable; the transliteration is a practical approximation aimed at
 * readable URLs, not a scholarly romanization.
 */

const TRANSLITERATION: Record<string, string> = {
  "ا": "a", "إ": "i", "أ": "a", "آ": "a", "ٱ": "a",
  "ب": "b", "ت": "t", "ث": "th", "ج": "j", "ح": "h",
  "خ": "kh", "د": "d", "ذ": "dh", "ر": "r", "ز": "z",
  "س": "s", "ش": "sh", "ص": "s", "ض": "d", "ط": "t",
  "ظ": "z", "ع": "a", "غ": "gh", "ف": "f", "ق": "q",
  "ك": "k", "ل": "l", "م": "m", "ن": "n", "ه": "h",
  "ة": "a", "و": "w", "ؤ": "w", "ي": "y", "ى": "a",
  "ئ": "y", "ء": "", "پ": "p", "چ": "ch", "ڤ": "v",
  "گ": "g", "ژ": "zh",
};

export interface SlugifyOptions {
  /** Separator between words (default "-") */
  separator?: string;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Build an ASCII slug, e.g. "أفضل عيادات الأسنان في بني سويف"
 * becomes "afdl-ayadat-alasnan-fy-bny-swyf".
 *
 * Latin text is lowercased, Arabic-Indic digits become Western
 * digits, and anything that is not [a-z0-9] collapses into the
 * separator. Returns an empty string when nothing usable remains.
 */
export function slugify(
  text: string,
  separatorOrOptions: string | SlugifyOptions = "-",
): string {
  const separator =
    typeof separatorOrOptions === "string"
      ? separatorOrOptions
      : (separatorOrOptions.separator ?? "-");

  let result = removeDiacritics(text);
  result = result.replace(/\u0640/g, ""); // tatweel
  result = toWesternDigits(result);
  result = result.replace(/./gsu, (char) => TRANSLITERATION[char] ?? char);
  result = result.toLowerCase();

  if (separator === "") {
    return result.replace(/[^a-z0-9]+/g, "");
  }

  result = result.replace(/[^a-z0-9]+/g, separator);
  result = result.replace(
    new RegExp(`${escapeRegExp(separator)}+`, "g"),
    separator,
  );

  // Trim any of the separator's characters from both ends,
  // matching PHP's trim($text, $separator).
  const trimChars = new Set(separator);
  let start = 0;
  let end = result.length;
  while (start < end && trimChars.has(result[start] as string)) {
    start++;
  }
  while (end > start && trimChars.has(result[end - 1] as string)) {
    end--;
  }
  return result.slice(start, end);
}

/** Namespace-style access, mirroring the PHP `Slug` class. */
export const Slug = {
  slugify,
} as const;
