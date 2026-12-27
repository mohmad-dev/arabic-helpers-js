/**
 * arabic-helpers — framework-agnostic TypeScript/JavaScript helpers for
 * Arabic text and Egyptian/Saudi data: Egyptian and Saudi mobile
 * numbers, Arabic dates, Arabic-Indic digits, Arabic slugs, text normalization for search, EGP money
 * formatting, and correct Arabic pluralization.
 *
 * Zero runtime dependencies. Works in Node.js, browsers, Next.js,
 * React, Vue, or anywhere JavaScript runs.
 *
 * The TypeScript/JavaScript sibling of the PHP package
 * mohmad-dev/arabic-helpers, with identical semantics.
 */

import { formatArabicDate } from "./arabic-date.js";
import { normalizeArabicText } from "./arabic-text.js";
import { toArabicIndicDigits, toWesternDigits } from "./digits.js";
import {
  isValidEgyptianMobile,
  normalizeEgyptianMobile,
} from "./egyptian-mobile.js";
import { formatEgp } from "./money.js";
import { pluralLabel, type PluralForms } from "./plural.js";
import { normalizeGulfMobile } from "./gulf-mobile.js";
import { normalizeSaudiMobile } from "./saudi-mobile.js";
import { slugify, type SlugifyOptions } from "./slug.js";

export {
  ArabicText,
  arabicRatio,
  containsArabic,
  normalizeArabicText,
  removeBidiControls,
  removeDiacritics,
  type ArabicTextNormalizeOptions,
  type NormalizeArabicTextOptions,
} from "./arabic-text.js";
export {
  Digits,
  containsArabicDigits,
  parseArabicNumber,
  toArabicIndicDigits,
  toExtendedArabicIndicDigits,
  toWesternDigits,
} from "./digits.js";
export {
  EgyptianMobile,
  egyptianMobileOperator,
  egyptianMobileToLocal,
  formatEgyptianMobileInternational,
  formatEgyptianMobileLocal,
  isValidEgyptianMobile,
  normalizeEgyptianMobile,
} from "./egyptian-mobile.js";
export {
  Money,
  formatEgp,
  formatPiasters,
  type FormatEgpOptions,
  type FormatPiastersOptions,
} from "./money.js";
export {
  Plural,
  pluralCategory,
  pluralForm,
  pluralLabel,
  type PluralCategory,
  type PluralForms,
  type PluralLabelOptions,
} from "./plural.js";
export { Slug, slugify, type SlugifyOptions } from "./slug.js";
export {
  SaudiMobile,
  formatSaudiMobileInternational,
  formatSaudiMobileLocal,
  isValidSaudiMobile,
  normalizeSaudiMobile,
  saudiMobileOperator,
  saudiMobileToLocal,
} from "./saudi-mobile.js";
export {
  GulfMobile,
  detectGulfCountry,
  formatGulfMobileInternational,
  gulfCountries,
  isValidGulfMobile,
  normalizeGulfMobile,
  type GulfCountry,
} from "./gulf-mobile.js";
export {
  ArabicDate,
  arabicMonthName,
  arabicWeekdayName,
  formatArabicDate,
  type ArabicMonthVariant,
  type FormatArabicDateOptions,
} from "./arabic-date.js";

/**
 * Convenience facade with short shortcuts to the individual helpers.
 * Use the dedicated functions/namespaces when you need full options.
 */
export const Arabic = {
  normalizeText(text: string): string {
    return normalizeArabicText(text);
  },

  slug(text: string, separatorOrOptions: string | SlugifyOptions = "-"): string {
    return slugify(text, separatorOrOptions);
  },

  westernDigits(text: string): string {
    return toWesternDigits(text);
  },

  arabicDigits(text: string): string {
    return toArabicIndicDigits(text);
  },

  normalizeMobile(number: string | null | undefined): string | null {
    return normalizeEgyptianMobile(number);
  },

  isValidMobile(number: string | null | undefined): boolean {
    return isValidEgyptianMobile(number);
  },

  normalizeSaudiMobile(number: string | null | undefined): string | null {
    return normalizeSaudiMobile(number);
  },
  normalizeGulfMobile(
    number: string | null | undefined,
    country?: string | null,
  ): string | null {
    return normalizeGulfMobile(number, country);
  },
  arabicDate(date: Date, withWeekday = false): string {
    return formatArabicDate(date, { withWeekday });
  },

  egp(
    amount: number | string,
    options: { arabicDigits?: boolean } | boolean = {},
  ): string {
    const arabicDigits =
      typeof options === "boolean" ? options : (options.arabicDigits ?? false);
    return formatEgp(amount, { arabicDigits });
  },

  plural(
    count: number,
    forms: PluralForms,
    options: { arabicDigits?: boolean } | boolean = {},
  ): string {
    const arabicDigits =
      typeof options === "boolean" ? options : (options.arabicDigits ?? false);
    return pluralLabel(count, forms, { arabicDigits });
  },
} as const;

export default Arabic;

export { normalizeIban, formatIban, isValidIban, ibanCountry, maskIban } from "./iban.js";

export { EGYPTIAN_GOVERNORATES, normalizeEgyptianId, egyptianIdBirthDate, isValidEgyptianIdFormat, egyptianIdGovernorate, egyptianIdGovernorateCode, egyptianIdGender, egyptianIdAge, isEgyptianIdAdult, maskEgyptianId, formatEgyptianId, parseEgyptianId, type EgyptianIdInfo } from "./egyptian-id.js";
export { hasArabic, arabicRatio as arabicLetterRatio, isMostlyArabic } from "./contains-arabic.js";
export { compareArabic, sortArabic, sortByArabic } from "./arabic-sort.js";
export { formatRelativeArabic, relativeFromNow } from "./relative-time.js";
export { formatHijri, hijriParts } from "./hijri-date.js";
export { formatCompactArabic, formatPercentArabic } from "./compact-number.js";
export { maskPhone } from "./mask-phone.js";
export { truncateArabic, graphemeLength } from "./truncate.js";
export { arabicInitials, firstName } from "./initials.js";

export {
  NumberWords,
  numberToArabicWords,
  type NumberToArabicWordsOptions,
} from "./number-words.js";
export {
  HijriDate,
  formatHijriDate,
  hijriDateParts,
  hijriMonthName,
  type FormatHijriDateOptions,
  type HijriDateParts,
} from "./hijri-date.js";
export {
  HijriDate,
  formatHijriDate,
  hijriDateParts,
  hijriMonthName,
  type FormatHijriDateOptions,
  type HijriDateParts,
} from "./hijri-date.js";
export {
  KeyboardLayout,
  arabicToEnglishKeyboard,
  englishToArabicKeyboard,
} from "./keyboard-layout.js";
export {
  ArabicSearch,
  filterArabicSearch,
  matchesArabicSearch,
  scoreArabicSearch,
  tokenizeArabicSearch,
  type ArabicSearchOptions,
} from "./arabic-search.js";
export {
  ArabicTextMetrics,
  arabicReadingTimeLabel,
  arabicReadingTimeMinutes,
  countArabicWords,
  truncateArabicText,
  type TruncateArabicTextOptions,
} from "./text-metrics.js";
export { Iban, ibanCountries } from "./iban.js";
export {
  Ordinal,
  arabicOrdinal,
  type ArabicOrdinalOptions,
} from "./ordinal.js";
export {
  Duration,
  formatArabicDuration,
  type FormatArabicDurationOptions,
} from "./duration.js";
export {
  PrivacyMask,
  maskArabicName,
  maskEmail,
  maskMobileNumber,
  type MaskMobileOptions,
} from "./privacy-mask.js";
export {
  ArabicCurrency,
  arabicCurrencies,
  formatArabicCurrency,
  type ArabicCurrencyCode,
  type FormatArabicCurrencyOptions,
} from "./arabic-currency.js";
