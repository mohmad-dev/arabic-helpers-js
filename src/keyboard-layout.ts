/**
 * Fix text typed with the wrong keyboard layout — the everyday
 * accident where "المدرسة" comes out as "hgl]vsi" because the
 * layout was still English, or "hello" comes out as "اثممخ".
 *
 * Uses the standard Arabic (101) layout mapping. Characters with
 * no counterpart on the other layout (digits, spaces, most
 * punctuation) pass through unchanged.
 */

/** English key -> the Arabic letter on the same key (Arabic 101). */
const EN_TO_AR: Readonly<Record<string, string>> = {
  q: "ض", w: "ص", e: "ث", r: "ق", t: "ف", y: "غ", u: "ع", i: "ه",
  o: "خ", p: "ح", "[": "ج", "]": "د",
  a: "ش", s: "س", d: "ي", f: "ب", g: "ل", h: "ا", j: "ت", k: "ن",
  l: "م", ";": "ك", "'": "ط",
  z: "ئ", x: "ء", c: "ؤ", v: "ر", b: "لا", n: "ى", m: "ة",
  ",": "و", ".": "ز", "/": "ظ", "`": "ذ",
};

const AR_TO_EN: Readonly<Record<string, string>> = Object.fromEntries(
  Object.entries(EN_TO_AR)
    // "لا" is two letters on one key; it has no single-key inverse,
    // so ل and ا keep mapping to g and h.
    .filter(([, arabic]) => arabic.length === 1)
    .map(([english, arabic]) => [arabic, english]),
);

/**
 * Convert text that was meant to be Arabic but typed on an English
 * layout back to Arabic. Uppercase letters map like lowercase
 * (Arabic has no case); unmapped characters pass through.
 *
 * @example
 * englishToArabicKeyboard("hgl]vsi"); // "المدرسه"
 * englishToArabicKeyboard("sghl");    // "سلام"
 */
export function englishToArabicKeyboard(text: string): string {
  return text.replace(/./gsu, (char) => EN_TO_AR[char.toLowerCase()] ?? char);
}

/**
 * Convert text that was meant to be English but typed on an Arabic
 * layout back to English (lowercase).
 *
 * @example
 * arabicToEnglishKeyboard("اثممخ"); // "hello"
 */
export function arabicToEnglishKeyboard(text: string): string {
  return text.replace(/./gsu, (char) => AR_TO_EN[char] ?? char);
}

/** Namespace-style access. */
export const KeyboardLayout = {
  englishToArabic: englishToArabicKeyboard,
  arabicToEnglish: arabicToEnglishKeyboard,
} as const;
