import { toWesternDigits } from "./digits.js";

/**
 * Arabic text normalization, useful for search indexing and matching
 * user input typed with inconsistent letter forms.
 */

export interface NormalizeArabicTextOptions {
  /** إ أ آ ٱ -> ا (default true) */
  normalizeAlef?: boolean;
  /** ى -> ي and ئ -> ي (default true) */
  normalizeYa?: boolean;
  /** ة -> ه (default false; changes meaning in some words) */
  normalizeTaMarbuta?: boolean;
  /** ؤ -> و (default true) */
  normalizeHamza?: boolean;
  /** Strip tashkeel (fatha, damma, shadda, …) (default true) */
  removeDiacritics?: boolean;
  /** Strip kashida ـ (default true) */
  removeTatweel?: boolean;
  /** Arabic-Indic digits -> Western digits (default false) */
  normalizeDigits?: boolean;
  /** Trim and collapse runs of whitespace to one space (default true) */
  collapseWhitespace?: boolean;
}

/** Alias matching the PHP method name. */
export type ArabicTextNormalizeOptions = NormalizeArabicTextOptions;

/**
 * Remove tashkeel (vowel marks): fathatan..sukun, superscript alef,
 * and Quranic annotation marks in the common ranges.
 */
export function removeDiacritics(text: string): string {
  return text.replace(
    /[\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED]/g,
    "",
  );
}

/**
 * Normalize Arabic text. Every rule is an option; see
 * {@link NormalizeArabicTextOptions} for the defaults.
 *
 * @example
 * normalizeArabicText("أحمد إبراهيم آمن"); // "احمد ابراهيم امن"
 * normalizeArabicText("مدرسة", { normalizeTaMarbuta: true }); // "مدرسه"
 */
export function normalizeArabicText(
  text: string,
  options: NormalizeArabicTextOptions = {},
): string {
  const {
    normalizeAlef = true,
    normalizeYa = true,
    normalizeTaMarbuta = false,
    normalizeHamza = true,
    removeDiacritics: shouldRemoveDiacritics = true,
    removeTatweel = true,
    normalizeDigits = false,
    collapseWhitespace = true,
  } = options;

  let result = text;

  if (shouldRemoveDiacritics) {
    result = removeDiacritics(result);
  }

  if (removeTatweel) {
    result = result.replace(/\u0640/g, "");
  }

  const map: Record<string, string> = {};

  if (normalizeAlef) {
    Object.assign(map, { "إ": "ا", "أ": "ا", "آ": "ا", "ٱ": "ا" });
  }
  if (normalizeYa) {
    Object.assign(map, { "ى": "ي", "ئ": "ي" });
  }
  if (normalizeTaMarbuta) {
    Object.assign(map, { "ة": "ه" });
  }
  if (normalizeHamza) {
    Object.assign(map, { "ؤ": "و" });
  }

  if (Object.keys(map).length > 0) {
    result = result.replace(/./gsu, (char) => map[char] ?? char);
  }

  if (normalizeDigits) {
    result = toWesternDigits(result);
  }

  if (collapseWhitespace) {
    result = result.replace(/\s+/g, " ").trim();
  }

  return result;
}

/** Whether the string contains at least one Arabic letter. */
export function containsArabic(text: string): boolean {
  return /[\u0600-\u06FF]/.test(text);
}

/**
 * Ratio of Arabic letters to all letters in the string (0.0–1.0).
 * Returns 0 when the string contains no letters.
 */
export function arabicRatio(text: string): number {
  const letters = text.match(/\p{L}/gu);
  if (letters === null || letters.length === 0) {
    return 0;
  }
  const arabic = text.match(/[\u0621-\u064A\u066E-\u06D3]/g);
  return (arabic?.length ?? 0) / letters.length;
}

/** Namespace-style access, mirroring the PHP `ArabicText` class. */
export const ArabicText = {
  normalize: normalizeArabicText,
  removeDiacritics,
  containsArabic,
  arabicRatio,
} as const;
